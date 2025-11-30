<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Http\Requests\StoreArticleRequest;
use App\Http\Requests\StoreCommentRequest;
use App\Http\Resources\ArticleResource;
use App\Http\Resources\CommentResource;
use App\Models\User;
use App\Models\Group;
use App\Models\Article;
use App\Models\Comment;
use App\Models\Like;
use App\Models\Recommend;
use App\Events\SocketArticle;
use Carbon\Carbon;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
#use Illuminate\Support\Facades\DB;

class ArticleController extends Controller
{
    public function showGroup(Request $request)
    {
        $groupName = 'main';
        $groupId = 1;

        if ($request->is('forum/main')) {
            $groupName = 'main';
        } else {
            $groupName = $request->group;
        }

        if ($groupName === 'main') {
            $groupId = 1;
        } else if ($groupName === 'side') {
            $groupId = 2;
        } else {
            $group = Group::select('id', 'exclusion')->where('name', $groupName)->firstOrFail();

            // prevent loading forbidden groups
            if ($group->exclusion) {
                Gate::authorize('view', $group);
            }

            $groupId = $group->id;
        }


        $articles = Article::with('user', 'getGroupComments.user', 'likesNames', 'recommendsNames')
            ->where('group_id', $groupId)
            ->withCount('likes', 'recommends')
            ->withExists([
                'likes' => function ($query) {
                    $query->where('likes.user_id', auth()->id());
                },
                'recommends' => function ($query) {
                    $query->where('recommends.user_id', auth()->id());
                }
            ])
            ->orderBy('last_contribution_at', 'desc')
            ->paginate(10);
        #->paginate(10, ['*'], 'page', 3);       
        #dd($messages);
        #xdebug_break();

        return inertia('Forum.page', [
            'articles' => ArticleResource::collection($articles),
            'forumCategory' => $groupId
        ]);
    }

    public function loadNextComment(Comment $comment)
    {
        // to prevent loading forbidden comments, if wanted:
        /*$group = Article::with('group:id,exclusion')->select('group_id')
            ->where('id', $comment->article_id)->firstOrFail()
            ->group;
        if ($group->exclusion) {
            Gate::authorize('view', $group);
        }*/


        //Load new comments that are newer then the given comment       
        $comments = Comment::with('user')
            ->where('article_id', $comment->article_id)
            ->where('created_at', '>', $comment->created_at)
            ->oldest()
            ->limit(20)->get();

        return CommentResource::collection($comments);
    }

    public function loadPreviousComment(Comment $comment)
    {
        // to prevent loading forbidden comments, if wanted:
        /*$group = Article::with('group:id,exclusion')->select('group_id')
            ->where('id', $comment->article_id)->firstOrFail()
            ->group;
        if ($group->exclusion) {
            Gate::authorize('view', $group);
        }*/


        //Load new comments that are older then the given comment       
        $comments = Comment::with('user')
            ->where('article_id', $comment->article_id)
            ->where('created_at', '<', $comment->created_at)
            ->oldest()
            ->limit(20)->get();

        return CommentResource::collection($comments);
    }

    public function ascComment(Request $request)
    {
        // to prevent loading forbidden comments, if wanted:
        /*$group = Article::with('group:id,exclusion')->select('group_id')
            ->where('id', $request->articleId)->firstOrFail()
            ->group;
        if ($group->exclusion) {
            Gate::authorize('view', $group);
        }*/

        $comments = Comment::with('user')
            ->where('article_id', $request->articleId)
            ->orderBy('created_at', 'asc')
            ->limit(20)->get();

        return CommentResource::collection($comments);
    }

    public function descComment(Request $request)
    {
        // to prevent loading forbidden comments, if wanted:
        /*$group = Article::with('group:id,exclusion')->select('group_id')
            ->where('id', $request->articleId)->firstOrFail()
            ->group;
        if ($group->exclusion) {
            Gate::authorize('view', $group);
        }*/

        $comments = Comment::with('user')
            ->where('article_id', $request->articleId)
            ->orderBy('created_at', 'desc')
            ->limit(20)->get();

        return CommentResource::collection($comments);
    }

    public function store(StoreArticleRequest $request)
    {
        if (RateLimiter::tooManyAttempts(Auth::user()->id . '.article.store', 2)) {
            $seconds = RateLimiter::availableIn(Auth::user()->id . '.article.store');
            #return response('Custom response...', 429, $headers);
            abort(429, 'You may try again in ' . intdiv($seconds, 60) . ' minutes.');
        }

        $data = $request->validated();
        $data['user_id'] = Auth::user()->id;
        $data['last_contribution_at'] = Carbon::now();

        Gate::authorize('createInForum', Auth::user());

        // to prevent writing in forbidden groups:
        $group = Group::select('id', 'exclusion')->findOrFail($data['group_id']);
        if ($group->exclusion) {
            Gate::authorize('view', $group);
        }


        $article = Article::create($data);

        RateLimiter::increment(Auth::user()->id . '.article.store', 86400, 1); // max is 2 per day
        SocketArticle::dispatch($article, 'article.created');
        return 'article.created';
    }

    public function storeComment(StoreCommentRequest $request)
    {
        if (RateLimiter::tooManyAttempts(Auth::user()->id . '.comment.store', 4)) {
            $seconds = RateLimiter::availableIn(Auth::user()->id . '.comment.store');
            abort(429, 'You may try again in ' . intdiv($seconds, 60) . ' minutes.');
        }

        $data = $request->validated();
        $data['user_id'] = Auth::user()->id;

        Gate::authorize('createInForum', Auth::user());

        // to prevent writing in forbidden groups:
        $group = Article::with('group:id,exclusion')->select('group_id')
            ->where('id', $request->article_id)->firstOrFail()
            ->group;
        if ($group->exclusion) {
            Gate::authorize('view', $group);
        }


        $comment = Comment::create($data);

        if ($comment->wasRecentlyCreated) {
            $article = Article::findOrFail($data['article_id']);
            $article->last_contribution_at = Carbon::now();
            $article->save();
        }

        RateLimiter::increment(Auth::user()->id . '.comment.store', 86400, 1); // max is 4 per day
        SocketArticle::dispatch($article, 'comment.created', $comment);
        return 'comment.created';
    }

    public function storeLike(Request $request)
    {
        $data = $request->validate([
            'article_id' => 'required',
        ]);

        $data['user_id'] = Auth::user()->id;

        Gate::authorize('createInForum', Auth::user());

        // to prevent writing in forbidden groups, if wanted:
        /*$group = Article::with('group:id,exclusion')->select('group_id')
            ->where('id', $request->article_id)->firstOrFail()
            ->group;
        $if ($group->exclusion) {
            Gate::authorize('view', $group);
        }*/


        $event = 'like.created';
        $like = Like::firstOrCreate($data);
        if (!$like->wasRecentlyCreated) {
            $like->delete();
            $event = 'like.deleted';
        }

        $article = Article::findOrFail($data['article_id']);

        SocketArticle::dispatch($article, $event, null, User::findOrFail($data['user_id']));
        return $event;
    }

    public function storeRecommend(Request $request)
    {
        $data = $request->validate([
            'article_id' => 'required',
        ]);

        $data['user_id'] = Auth::user()->id;

        Gate::authorize('createInForum', Auth::user());

        // to prevent writing in forbidden groups, if wanted:
        /*$group = Article::with('group:id,exclusion')->select('group_id')
            ->where('id', $request->article_id)->firstOrFail()
            ->group;
        $if ($group->exclusion) {
            Gate::authorize('view', $group);
        }*/


        $event = 'recommend.created';
        $recommend = Recommend::firstOrCreate($data);
        if (!$recommend->wasRecentlyCreated) {
            $recommend->delete();
            $event = 'recommend.deleted';
        }

        $article = Article::findOrFail($data['article_id']);

        SocketArticle::dispatch($article, $event, null, User::findOrFail($data['user_id']));
        return $event;
    }
}
