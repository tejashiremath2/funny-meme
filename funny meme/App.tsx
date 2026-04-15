import { useState } from "react";
import { MemeCanvas } from "./components/MemeCanvas";
import { MemeControls } from "./components/MemeControls";
import { TemplateGallery } from "./components/TemplateGallery";
import { MemeTemplate } from "./types/meme";
import { defaultTemplates } from "./data/templates";

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState<MemeTemplate>(defaultTemplates[0]);
  const [topText, setTopText] = useState("When the code works");
  const [bottomText, setBottomText] = useState("on the first try");
  const [textColor, setTextColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState(32);
  const [showTemplates, setShowTemplates] = useState(false);

  const handleTemplateSelect = (template: MemeTemplate) => {
    setSelectedTemplate(template);
    setShowTemplates(false);
  };

  const handleRandomTemplate = () => {
    const randomIndex = Math.floor(Math.random() * defaultTemplates.length);
    setSelectedTemplate(defaultTemplates[randomIndex]);
  };

  const handleClearText = () => {
    setTopText("");
    setBottomText("");
  };

  return (
    <div className="min-h-screen bg-violet-950">
      {/* Header */}
      <header className="bg-violet-900 border-b border-violet-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">😂</span>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Meme<span className="text-yellow-400">Lab</span>
            </h1>
          </div>
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="px-4 py-2 bg-violet-800 text-violet-200 rounded-lg hover:bg-violet-700 transition-colors text-sm font-medium"
          >
            {showTemplates ? "Hide Templates" : "Browse Templates"}
          </button>
        </div>
      </header>

      {/* Template Gallery */}
      {showTemplates && (
        <TemplateGallery
          templates={defaultTemplates}
          selectedId={selectedTemplate.id}
          onSelect={handleTemplateSelect}
          onClose={() => setShowTemplates(false)}
        />
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Canvas Section */}
          <div className="space-y-4">
            <div className="bg-violet-900 rounded-2xl p-6 border border-violet-800">
              <h2 className="text-lg font-semibold text-white mb-4">Preview</h2>
              <MemeCanvas
                template={selectedTemplate}
                topText={topText}
                bottomText={bottomText}
                textColor={textColor}
                fontSize={fontSize}
              />
            </div>

            {/* Quick Actions */}
            <div className="flex gap-3">
              <button
                onClick={handleRandomTemplate}
                className="flex-1 py-3 bg-fuchsia-600 text-white rounded-xl font-semibold hover:bg-fuchsia-500 transition-colors"
              >
                🎲 Random Template
              </button>
              <button
                onClick={handleClearText}
                className="flex-1 py-3 bg-violet-800 text-violet-200 rounded-xl font-semibold hover:bg-violet-700 transition-colors"
              >
                🗑️ Clear Text
              </button>
            </div>
          </div>

          {/* Controls Section */}
          <div className="bg-violet-900 rounded-2xl p-6 border border-violet-800">
            <h2 className="text-lg font-semibold text-white mb-6">Customize Your Meme</h2>
            <MemeControls
              topText={topText}
              bottomText={bottomText}
              textColor={textColor}
              fontSize={fontSize}
              onTopTextChange={setTopText}
              onBottomTextChange={setBottomText}
              onTextColorChange={setTextColor}
              onFontSizeChange={setFontSize}
            />
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-gradient-to-r from-violet-900 to-fuchsia-900 rounded-2xl p-6 border border-violet-700">
          <h3 className="text-white font-semibold mb-3">💡 Pro Tips</h3>
          <ul className="text-violet-200 text-sm space-y-2">
            <li>• Use ALL CAPS for classic meme style</li>
            <li>• Keep text short and punchy for maximum impact</li>
            <li>• Try different font sizes for various templates</li>
            <li>• Right-click on the meme to save it!</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;