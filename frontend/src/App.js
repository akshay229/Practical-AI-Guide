import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Workflows from "@/pages/Workflows";
import WorkflowDetail from "@/pages/WorkflowDetail";
import PromptStudio from "@/pages/PromptStudio";
import Learn from "@/pages/Learn";
import About from "@/pages/About";
import Privacy from "@/pages/Privacy";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/workflows" element={<Workflows />} />
            <Route path="/workflows/:slug" element={<WorkflowDetail />} />
            <Route path="/prompt-lab" element={<PromptStudio />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#131313",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#f5f5f5",
          },
        }}
      />
    </div>
  );
}

export default App;
