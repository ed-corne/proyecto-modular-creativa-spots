// components/Tabs.jsx

export default function Tabs({ tabs, activeTab, setActiveTab, className }) {
  return (
    <div className={`flex w-full justify-evenly ${className || ""}`}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          className={`w-1/2 border-b-4 p-2 text-center transition-all duration-200 ${
            activeTab === tab.key
              ? "border-cyan-500 font-semibold text-cyan-500"
              : "border-transparent text-gray-500 hover:text-white"
          }`}
          onClick={() => setActiveTab(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
