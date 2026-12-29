import type { RouteObject } from "react-router";

import MainLayout from "../components/layout/MainLayout";

import HomePage from "../pages/HomePage";
import ProjectsPage from "../pages/ProjectsPage";
import EasyTripPage from "../pages/EasyTripPage";
import QuickNotePage from "../pages/QuickNotePage";
import ProjectDetailPage from "../pages/ProjectDetailPage";
import ContactPage from "../pages/ContactPage";
import PokemonMemoryPage from "../pages/PokemonMemoryPage";
import JournalPage from "../pages/JournalPage";
import JournalArticlePage from "../pages/JournalArticlePage";

const routes: RouteObject[] = [
  {
    element: <MainLayout />,

    children: [
      {
        path: "/",
        element: <HomePage />,
      },

      {
        path: "/projects",
        element: <ProjectsPage />,
      },

      // Existing detailed pages
      {
        path: "/projects/easytrip",
        element: <EasyTripPage />,
      },

      {
        path: "/projects/quicknote",
        element: <QuickNotePage />,
      },

      // Pokémon details
      {
        path: "/projects/pokemon-memory",
        element: <PokemonMemoryPage />,
      },

      // Dynamic case study route (MiniSOC, Wazuh, Windows Event Log Lab, etc.)
      {
        path: "/projects/:slug",
        element: <ProjectDetailPage />,
      },

      {
        path: "/journal",
        element: <JournalPage />,
      },

      {
        path: "/journal/:slug",
        element: <JournalArticlePage />,
      },

      {
        path: "/contact",
        element: <ContactPage />,
      },
    ],
  },
];

export default routes;