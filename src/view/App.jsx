import TopBar from "./TopBar";
import NameInput from "./NameInput";

import Books from "./Books";
import Customers from "./Customers";
import Employees from "./Employees";

export default function App() {
  return (
    <div className="app">
      <TopBar>React Components are state machines</TopBar>

      <h1 className="headline white-text">
        &lt;&lt;&lt;&lt; Stateful Bookstore &gt;&gt;&gt;&gt;
      </h1>

      <Books />
      <Customers />
      <Employees />

      <br />
      <hr />

      <NameInput />
    </div>
  );
}
