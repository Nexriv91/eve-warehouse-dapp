import { EveFrontierProvider, useConnection, useSmartObject } from "@evefrontier/dapp-kit";
import { QueryClient } from "@tanstack/react-query";
import "./App.css";

const queryClient = new QueryClient();

function WarehouseApp() {
  const { isConnected, handleConnect } = useConnection();
  const { assembly, loading } = useSmartObject();

  const params = new URLSearchParams(window.location.search);
  const tenant = params.get("tenant") ?? "utopia";
  const itemId = params.get("itemId") ?? "1000006360738";

  if (!isConnected) {
    return (
      <main className="page">
        <section className="card">
          <h1>Warehouse Control</h1>
          <p>Assembly ID: {itemId}</p>
          <p>Tenant: {tenant}</p>
          <button onClick={handleConnect}>Connect with EVE Vault</button>
        </section>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="page">
        <section className="card">
          <h1>Warehouse Control</h1>
          <p>Loading assembly...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Warehouse Control</h1>

        <div className="grid">
          <div>
            <strong>Assembly ID</strong>
            <p>{itemId}</p>
          </div>

          <div>
            <strong>Tenant</strong>
            <p>{tenant}</p>
          </div>

          <div>
            <strong>Assembly Name</strong>
            <p>{assembly?.name ?? "Unknown / not loaded"}</p>
          </div>
        </div>
      </section>

      <section className="card">
        <h2>Warehouse Inventory</h2>
        <p>
          This is where you will show storage contents, reserved quantities,
          factory demand, and available stock.
        </p>

        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Total</th>
              <th>Reserved</th>
              <th>Available</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tritanium</td>
              <td>0</td>
              <td>0</td>
              <td>0</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <EveFrontierProvider queryClient={queryClient}>
      <WarehouseApp />
    </EveFrontierProvider>
  );
}