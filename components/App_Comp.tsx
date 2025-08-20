import { Component } from "react";

interface AppState {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
}
class App extends Component<Record<string, never>, AppState> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      theme: "dark", 
      language: "vietnamese",
    };
  }

  toggleTheme = () => {
    this.setState((prev) => ({
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  };

  toggleLanguage = () => {
    this.setState((prev) => ({
      language: prev.language === "english" ? "vietnamese" : "english",
    }));
  };

  render() {
    const { theme, language } = this.state;
    const appStyle = {
      backgroundColor: theme === "light" ? "#fff" : "#000",
      color: theme === "light" ? "#000" : "#fff",
      padding: "20px",
    };
    const themeText = theme === "light" ? "Sang" : "Toi";
    const languageText = language === "english" ? "English" : "Tieng Viet";

    return (
      <div style={appStyle}>
        <h2>Nen: {themeText}</h2>
        <h2>Ngon ngu: {languageText}</h2>
        <button onClick={this.toggleTheme} style={{ marginRight: "10px" }}>Doi nen</button>
        <button onClick={this.toggleLanguage}>Doi ngon ngu</button>
      </div>
    );
  }
}

export default App;