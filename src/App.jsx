import { useState } from "react";
import { episodeList } from "./data.js";

// Component to display the list of episodes
function EpisodeList({ episodes, selectedEpisode, onEpisodeSelect }) {
  return (
    <div className="episode-list">
      <h2>Episodes</h2>
      <ul>
        {episodes.map((episode) => (
          <li
            key={episode.id}
            className={`episode-item ${selectedEpisode?.id === episode.id ? 'selected' : ''}`}
            onClick={() => onEpisodeSelect(episode)}
          >
            {episode.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Component to display episode details
function EpisodeDetails({ episode }) {
  if (!episode) {
    return (
      <div className="episode-details">
        <p className="no-selection">Please select an episode to view details.</p>
      </div>
    );
  }

  return (
    <div className="episode-details">
      <h2>Episode {episode.id}: {episode.title}</h2>
      <p className="episode-description">{episode.description}</p>
    </div>
  );
}

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  const handleEpisodeSelect = (episode) => {
    setSelectedEpisode(episode);
  };

  return (
    <div className="app">
      <header>
        <h1>Dark Echoes</h1>
        <p className="subtitle">A thrilling TV series</p>
      </header>
      <main className="main-content">
        <EpisodeList 
          episodes={episodes}
          selectedEpisode={selectedEpisode}
          onEpisodeSelect={handleEpisodeSelect}
        />
        <EpisodeDetails episode={selectedEpisode} />
      </main>
    </div>
  );
}
