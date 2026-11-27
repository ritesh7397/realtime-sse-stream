import { LiveSseStream } from "./components/LiveSseStream";
import { SSE_ENDPOINTS } from "./config/sseEndpoints";
function App(){
  return(
    <main className="p-4">
      <LiveSseStream 
        streamUrl={SSE_ENDPOINTS.clock}
        title="Live Clock SSE Feed"
      />
     </main>
  )
}

export default App;