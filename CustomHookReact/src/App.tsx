import { Counter } from "./Counter"
import { Form } from "./Form"
import { GitHubUser } from "./GitHubUser"
import { CurrentLocation } from "./CurrentLocation"

function App() {
  return (
    <div>
    <Counter />
    <Form />
    <GitHubUser username="14kbped"/>
    <CurrentLocation />
    </div>
  )
};

export default App
