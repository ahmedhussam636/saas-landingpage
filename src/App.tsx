import { HashRouter } from "react-router-dom"
import OverstoryStudioLanding from "@/components/ui/overstory-studio-landing"
import { LanguageProvider } from "@/components/ui/overstory/i18n"

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <OverstoryStudioLanding />
      </HashRouter>
    </LanguageProvider>
  )
}
