import axios from "axios";

import { useState } from "react";

import "./AddMemory.css";

const AddMemory = () => {
  return (
    <div className="add-memory-page">
      <h2>Crie uma nova memória</h2>
      <form>
        <label>
          <p>Título:</p>
          <input type="text" placeholder="Defina um título" name="title" />
        </label>
        <label>
          <p>Descrição:</p>
          <textarea
            type="text"
            placeholder="Explique o que aconteceu..."
            name="description"
          ></textarea>
        </label>
        <label>
          <p>Foto:</p>
          <input type="file" name="image" />
          <input type="submit" className="btn" value="Enviar" />
        </label>
      </form>
    </div>
  );
};

export default AddMemory;
