import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import MainLayout from '../templates/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import InvitationsListPage from '../pages/InvitationsListPage';
import InvitationEditPage from '../pages/invitations/InvitationEditPage';
import CoupleInfoForm from '../pages/invitations/invitationDetail/CoupleInfoForm';
import EventSchedule from '../pages/invitations/invitationDetail/EventSchedule';
import Gallery from '../pages/invitations/invitationDetail/Gallery';
import Gift from '../pages/invitations/invitationDetail/Gift';
import GuestList from '../pages/invitations/invitationDetail/GuestList';
import IgStory from '../pages/invitations/invitationDetail/IgStory';
import LoveStories from '../pages/invitations/invitationDetail/LoveStories';
import Music from '../pages/invitations/invitationDetail/Music';
import Quote from '../pages/invitations/invitationDetail/Quote';
import Rsvp from '../pages/invitations/invitationDetail/Rsvp';
import Setting from '../pages/invitations/invitationDetail/Setting';
import Streaming from '../pages/invitations/invitationDetail/Streaming';
import Themes from '../pages/invitations/invitationDetail/Themes';
import Wishes from '../pages/invitations/invitationDetail/Wishes';
import Login from '../components/Login';
import Register from '../components/Register';
import LandingPage from '../pages/LandingPage';
import TemplateExample from '../pages/TemplateExample';

const Router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      // Public routes (no layout needed)
      { index: true, element: <LandingPage /> },
      { path: '/template/:id', element: <TemplateExample /> },
      { path: '/preview/:id', element: <TemplateExample /> },
      
      // Auth routes
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      
      // Protected routes (with layout)
      {
        element: <MainLayout />,
        children: [
          { path: 'dashboard', element: <DashboardPage /> },
          { path: 'invitation', element: <InvitationsListPage /> },
          { path: 'invitation/:id/', element: <InvitationEditPage /> },
          { path: 'invitation/:id/couple-info', element: <CoupleInfoForm /> },
          { path: 'invitation/:id/schedules', element: <EventSchedule /> },
          { path: 'invitation/:id/gallery', element: <Gallery /> },
          { path: 'invitation/:id/gift', element: <Gift /> },
          { path: 'invitation/:id/guestlist', element: <GuestList /> },
          { path: 'invitation/:id/ig-story', element: <IgStory /> },
          { path: 'invitation/:id/love-stories', element: <LoveStories /> },
          { path: 'invitation/:id/music', element: <Music /> },
          { path: 'invitation/:id/quote', element: <Quote /> },
          { path: 'invitation/:id/rsvp', element: <Rsvp /> },
          { path: 'invitation/:id/setting', element: <Setting /> },
          { path: 'invitation/:id/streaming', element: <Streaming /> },
          { path: 'invitation/:id/themes', element: <Themes /> },
          { path: 'invitation/:id/wishes', element: <Wishes /> },
        ],
      },
    ],
  },
]);

export default Router;