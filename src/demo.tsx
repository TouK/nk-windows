import React from "react";
import { ContentGetter } from "./demo/contentGetter";
import { DebugButtons } from "./demo/DebugButtons";
import { DemoWindowKind } from "./demo/DemoWindowKind";
import { WindowManagerComponents, WindowManagerProvider } from "./index";

const Header: React.FC = () => {
  if (window["Cypress"]) return null;

  // TODO: investigate why `resolveJsonModule` breaks type definition generation
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { name, version } = require("../package.json");

  return (
    <header style={{ fontFamily: "monospace" }}>
      <h1>{name}</h1>
      <h2>v{version}</h2>
    </header>
  );
};

const Demo = ({ components }: { components?: Partial<WindowManagerComponents<DemoWindowKind>> }) => {
  return (
    <WindowManagerProvider<DemoWindowKind>
      contentGetter={ContentGetter}
      components={components}
      theme={{
        colors: {
          focusColor: "#FF0000",
        },
      }}
    >
      <Header />
      <DebugButtons />
    </WindowManagerProvider>
  );
};

export default Demo;
