import { UserProvider } from "../Contexts/userContext";
import { ModalProvider } from "../Contexts/modalContext";
import { ArticlesProvider } from "../Contexts/articlesContext";
import Header from "../Components/Header/Header";
import ForumIndex from "../Components/Views/Forum/ForumIndex";
import { EventBusProvider } from "../Contexts/EventBusContext";


function Forum() {

  return (
    <ModalProvider>
      <UserProvider>
        <Header />


        <EventBusProvider>
          <ArticlesProvider>
            <ForumIndex />
          </ArticlesProvider>
        </EventBusProvider>


      </UserProvider>
    </ModalProvider>
  );
}

export default Forum;