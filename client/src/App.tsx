import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import ConseilAudit from "./pages/ConseilAudit";
import FormationIA from "./pages/FormationIA";
import DeveloppementIA from "./pages/DeveloppementIA";
import APropos from "./pages/APropos";
import Contact from "./pages/Contact";
import MentionsLegales from "./pages/MentionsLegales";
import NotFound from "./pages/NotFound";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/conseil-audit-ia" component={ConseilAudit} />
        <Route path="/formation-ia" component={FormationIA} />
        <Route path="/developpement-solutions-ia" component={DeveloppementIA} />
        <Route path="/a-propos" component={APropos} />
        <Route path="/contact" component={Contact} />
        <Route path="/mentions-legales" component={MentionsLegales} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
