import { useState } from "react";
import { AppHeader } from "./components/app-header";
import { BottomNavigation } from "./components/bottom-navigation";
import { BookLoversLibraryScreen } from "./components/booklovers-library-screen";
import { BookLoversDiscoverScreen } from "./components/booklovers-discover-screen";
import { BookLoversSocialScreen } from "./components/booklovers-social-screen";
import { BookLoversProfileScreen } from "./components/booklovers-profile-screen";
import { AuthProvider } from "./lib/auth-context";

export default function App() {
  const [activeTab, setActiveTab] = useState("library");

  const renderScreen = () => {
    switch (activeTab) {
      case "library":
        return <BookLoversLibraryScreen />;
      case "discover":
        return <BookLoversDiscoverScreen />;
      case "social":
        return <BookLoversSocialScreen />;
      case "profile":
        return <BookLoversProfileScreen />;
      default:
        return <BookLoversLibraryScreen />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-background max-w-md mx-auto">
        <AppHeader />
        <main className="overflow-auto">
          {renderScreen()}
        </main>
        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </AuthProvider>
  );
}