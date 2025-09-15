
import OpenAISettings from "@/components/bid-navigator/openai-config/OpenAISettings";

export default function AISettingsPage() {
  return (
    <div className="container min-h-screen py-8 px-4 flex flex-col items-center justify-start bg-slate-950">
      <h1 className="text-xl md:text-2xl font-bold mb-4 text-center text-white">
        AI Integration Settings
      </h1>
      <p className="text-slate-300 mb-8 text-center max-w-md">
        Configure your OpenAI API key to enable AI-powered document analysis.
      </p>
      
      <OpenAISettings />
    </div>
  );
}
