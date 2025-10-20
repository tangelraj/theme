// src/App.jsx
import React from "react";
import withTheme from "./hoc/withTheme.jsx";
import Card from "./components/Card.jsx";

const ThemedCard = withTheme(Card);

export default function App() {
  return <ThemedCard />;
}
