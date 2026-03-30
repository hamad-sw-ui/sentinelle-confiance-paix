import { useState } from "react";
import { Key, Eye, EyeOff, Save } from "lucide-react";
import { loadApiKey, saveApiKey } from "../lib/storage";

interface ApiKeyInputProps {
  onKeySet: (key: string) => void;
}

export function ApiKeyInput({ onKeySet }: ApiKeyInputProps) {
  const [key, setKey] = useState(loadApiKey());
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    saveApiKey(key);
    onKeySet(key);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-4">
      <div className="flex items-center gap-2 mb-2">
        <Key className="h-4 w-4 text-amber-400" />
        <span className="text-sm font-medium text-slate-300">
          Cle API Anthropic
        </span>
      </div>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type={show ? "text" : "password"}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="sk-ant-..."
            className="w-full rounded-lg border border-slate-600 bg-slate-900/50 px-3 py-2 pr-10 text-sm text-slate-200 placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-2 text-sm font-medium text-white hover:bg-amber-500 transition-colors"
        >
          <Save className="h-4 w-4" />
          {saved ? "OK" : "Sauver"}
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Votre cle est stockee localement et transmise de maniere securisee au serveur proxy.
      </p>
    </div>
  );
}
