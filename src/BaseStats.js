import "./BaseStats.css";
import "./App.js";

function BaseStats({ stats, clicker }) {
  const { hp, attack, defense, speed } = stats;
  return (
    <div className="base-stats">
      <h1>Base Stats</h1>
      <button className="sp-stats" onClick={clicker}>
        {" "}
        Check Special Stats{" "}
      </button>
      <table>
        <tbody>
          <tr>
            <td>Hit points</td>
            <td>{hp}</td>
          </tr>
          <tr>
            <td>Attack </td>
            <td>{attack}</td>
          </tr>
          <tr>
            <td>Defense</td>
            <td>{defense}</td>
          </tr>
          <tr>
            <td>Speed</td>
            <td>{speed} </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default BaseStats;
