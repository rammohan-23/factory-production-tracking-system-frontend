import { useEffect, useState, useMemo } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
function App() {
  const [data, setData] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [chartType, setChartType] = useState("production");
  const [editForm, setEditForm] = useState({
    machineId: "",
    unitsProduced: "",
    shift: "",
  });
  const [form, setForm] = useState({
    machineId: "",
    unitsProduced: "",
    shift: "",
  });
  useEffect(() => {
    fetch("http://localhost:8080/production/full")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);
  // console.log(data);
  const totalProduction = data.reduce(
    (sum, item) => sum + item.unitsProduced,
    0
  );

  // const chartData = data
  //   .sort((a, b) => a.id - b.id)
  //   .map((item) => ({
  //     name: "P" + item.id,
  //     units: item.unitsProduced,
  //   }));

  const chartData = useMemo(() => {
  return data
    .sort((a, b) => a.id - b.id)
    .map(item => ({
      name: "P" + item.id,
      units: item.unitsProduced
    }));
}, [data]);

  // const shiftData = Object.values(
  //   data.reduce((acc, item) => {
  //     acc[item.shift] = acc[item.shift] || { shift: item.shift, units: 0 };
  //     acc[item.shift].units += item.unitsProduced;
  //     return acc;
  //   }, {})
  // );
const shiftData = useMemo(() => {
  return Object.values(
    data.reduce((acc, item) => {
      acc[item.shift] = acc[item.shift] || { shift: item.shift, units: 0 };
      acc[item.shift].units += item.unitsProduced;
      return acc;
    }, {})
  );
}, [data]);

  // const machineData = Object.values(
  //   data.reduce((acc, item) => {
  //     const name = item.machine?.name || "Unknown";

  //     if (!acc[name]) {
  //       acc[name] = { machine: name, units: 0 };
  //     }

  //     acc[name].units += item.unitsProduced;

  //     return acc;
  //   }, {})
  // );

  const machineData = useMemo(() => {
  return Object.values(
    data.reduce((acc, item) => {
      const name = item.machine?.name || "Unknown";

      if (!acc[name]) {
        acc[name] = { machine: name, units: 0 };
      }

      acc[name].units += item.unitsProduced;
      return acc;
    }, {})
  );
}, [data]);

  const addProduction = () => {
    if (!form.machineId || isNaN(form.machineId)) {
      alert("Enter valid Machine ID");
      return;
    }

    if (!form.unitsProduced || form.unitsProduced <= 0) {
      alert("Units must be > 0");
      return;
    }

    if (!["DAY", "NIGHT"].includes(form.shift.toUpperCase())) {
      alert("Shift must be DAY or NIGHT");
      return;
    }

    fetch("http://localhost:8080/production", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        shift: form.shift.toUpperCase(),
      }),
    }).then(() => window.location.reload());
  };

  const deleteProduction = (id) => {
    fetch(`http://localhost:8080/production/${id}`, {
      method: "DELETE",
    }).then(() => window.location.reload());
  };

  const updateProduction = () => {
    fetch(`http://localhost:8080/production/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm),
    }).then(() => {
      setEditingId(null);
      window.location.reload();
    });
  };

  const totalMachines = new Set(data.map((item) => item.machine?.id)).size;

  if (!data.length) return <h2>Loading...</h2>;
  return (
    <div style={{ padding: "20px" }}>
      <h1>Factory Dashboard</h1>

      {/* DASHBOARD CARDS */}
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Production</h3>
          <p>{totalProduction}</p>
        </div>

        <div style={cardStyle}>
          <h3>Total Machines</h3>
          <p>{totalMachines}</p>
        </div>
      </div>

      {/* FORM */}
      <div
        style={{
          margin: "20px 0",
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          placeholder="Machine ID"
          onChange={(e) => setForm({ ...form, machineId: e.target.value })}
        />

        <input
          placeholder="Units"
          onChange={(e) => setForm({ ...form, unitsProduced: e.target.value })}
        />

        <select
          onChange={(e) => setForm({ ...form, shift: e.target.value })}
          value={form.shift}
        >
          <option value="">Select Shift</option>
          <option value="DAY">DAY</option>
          <option value="NIGHT">NIGHT</option>
        </select>

        <button onClick={addProduction}>Add</button>
      </div>

      {/* <h2>Production Chart</h2>

<BarChart width={700} height={350} data={chartData}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Bar dataKey="units" />
</BarChart> */}
      <div style={{ margin: "20px 0" }}>
        <label>Select Chart: </label>

        <select
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
        >
          <option value="production">Production Trend</option>
          <option value="shift">Shift Production</option>
          <option value="machine">Machine Production</option>
        </select>
      </div>
      {/* <h2>Production Trend</h2>

<LineChart width={700} height={350} data={chartData}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Line type="monotone" dataKey="units" />
</LineChart>
<div style={{ marginTop: "30px" }}>
  <h2>Shift Production</h2>

  <BarChart width={700} height={350} data={shiftData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="shift" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="units" />
  </BarChart>
</div>

<div style={{ marginTop: "30px" }}>
  <h2>Machine Production</h2>

  <BarChart width={700} height={350} data={machineData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="machine" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="units" />
  </BarChart>
</div> */}

      {chartType === "production" && (
        <>
          <h2>Production Trend</h2>

          <LineChart width={700} height={350} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="units" />
          </LineChart>
        </>
      )}

      {chartType === "shift" && (
        <>
          <h2>Shift Production</h2>

          <BarChart width={700} height={350} data={shiftData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="shift" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="units" />
          </BarChart>
        </>
      )}

      {chartType === "machine" && (
        <>
          <h2>Machine Production</h2>

          <BarChart width={700} height={350} data={machineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="machine" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="units" />
          </BarChart>
        </>
      )}

      {/* DATA LIST */}
      {/* {data.map(item => (
      <div key={item.id} style={{
        borderRadius: "10px",
        padding: "15px",
        margin: "15px 0",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}>
        <h3>Production #{item.id}</h3>
        <button
  onClick={() => {
    setEditingId(item.id);
    setEditForm({
      machineId: item.machine?.id,
      unitsProduced: item.unitsProduced,
      shift: item.shift
    });
  }}
  style={{
    marginLeft: "10px",
    background: "blue",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer"
  }}
>
  Edit
</button>
<button
 onClick={() => {
  if (window.confirm("Delete this production?")) {
    deleteProduction(item.id);
  }
}}
  style={{
    marginTop: "10px",
    background: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer"
  }}
>
  Delete
</button>
        {editingId === item.id ? (
  <div>
    <input
      value={editForm.machineId}
      onChange={e => setEditForm({ ...editForm, machineId: e.target.value })}
      placeholder="Machine ID"
    />

    <input
      value={editForm.unitsProduced}
      onChange={e => setEditForm({ ...editForm, unitsProduced: e.target.value })}
      placeholder="Units"
    />

    <input
      value={editForm.shift}
      onChange={e => setEditForm({ ...editForm, shift: e.target.value })}
      placeholder="Shift"
    />

    <button onClick={updateProduction}>Save</button>
  </div>
) : (
  <>
    <p><b>Units:</b> {item.unitsProduced}</p>
    <p><b>Shift:</b> {item.shift}</p>
  </>
)}

        {item.machine && (
          <div>
            <h4>Machine</h4>
            <p>{item.machine.name}</p>

            <p style={{
              color: item.machine.status === "RUNNING" ? "green" : "red"
            }}>
              Status: {item.machine.status}
            </p>

            <p>Location: {item.machine.location}</p>
          </div>
        )}
      </div>
    ))} */}

      <div style={{ marginTop: "30px" }}>
        <h2>Production List</h2>

        <table
          border="1"
          cellPadding="10"
          style={{ borderCollapse: "collapse", width: "100%" }}
        >
          <thead style={{ background: "#f0f0f0" }}>
            <tr>
              <th>ID</th>
              <th>Machine</th>
              <th>Units</th>
              <th>Shift</th>
              <th>Status</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>

                <td>{item.machine?.name || "N/A"}</td>

                <td>
                  {editingId === item.id ? (
                    <input
                      value={editForm.unitsProduced}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          unitsProduced: e.target.value,
                        })
                      }
                    />
                  ) : (
                    item.unitsProduced
                  )}
                </td>

                <td>
                  {editingId === item.id ? (
                    <select
                      value={editForm.shift}
                      onChange={(e) =>
                        setEditForm({ ...editForm, shift: e.target.value })
                      }
                    >
                      <option value="DAY">DAY</option>
                      <option value="NIGHT">NIGHT</option>
                    </select>
                  ) : (
                    item.shift
                  )}
                </td>

                <td
                  style={{
                    color: item.machine?.status === "RUNNING" ? "green" : "red",
                  }}
                >
                  {item.machine?.status}
                </td>

                <td>{item.machine?.location}</td>

                <td>
                  {editingId === item.id ? (
                    <button onClick={updateProduction}>Save</button>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingId(item.id);
                        setEditForm({
                          machineId: item.machine?.id || "",
                          unitsProduced: item.unitsProduced,
                          shift: item.shift,
                        });
                      }}
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() => {
                      if (window.confirm("Delete this production?")) {
                        deleteProduction(item.id);
                      }
                    }}
                    style={{ marginLeft: "5px", color: "red" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const cardStyle = {
  padding: "20px",
  border: "1px solid #ccc",
  borderRadius: "10px",
  width: "200px",
  background: "#f5f5f5",
};

export default App;
