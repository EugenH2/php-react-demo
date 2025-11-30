<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ArticleController;

Route::redirect('/', '/forum/main');
Route::redirect('main', '/forum/main');
Route::redirect('/forum', '/forum/main');
Route::get('forum/{group}', [ArticleController::class, 'showGroup'])->name('forum.show');

Route::get('/comment/next/{comment}', [ArticleController::class, 'loadNextComment'])->name('comment.loadNextComment');
Route::get('/comment/previous/{comment}', [ArticleController::class, 'loadPreviousComment'])->name('comment.loadPreviousComment');
Route::get('/comment/asc/{articleId}', [ArticleController::class, 'ascComment'])->name('comment.asc');
Route::get('/comment/desc/{articleId}', [ArticleController::class, 'descComment'])->name('comment.desc');

Route::post('/article', [ArticleController::class, 'store'])->name('article.store');
Route::post('/comment', [ArticleController::class, 'storeComment'])->name('comment.store');

Route::post('/article/like', [ArticleController::class, 'storeLike'])->name('like.store');
Route::post('/article/recommend', [ArticleController::class, 'storeRecommend'])->name('recommend.store');


require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
