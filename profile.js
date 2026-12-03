
"use strict";

const profilePanel = document.querySelector("#profile .card");

if (profilePanel) {

  profilePanel.innerHTML = `
    <h3>MON IDENTITE</h3>

    <form id="profileForm">

      <label>Mon pseudo</label>
      <input id="pseudo" maxlength="24"
        required placeholder="Capitaine">

      <label>Mon personnage</label>
      <select id="character">
        <option>Dragon</option>
        <option>Luffy</option>
        <option>Ace</option>
        <option>Zoro</option>
        <option>Shanks</option>
        <option>Law</option>
        <option>Nami</option>
        <option>Robin</option>
      </select>

      <label>Ma biographie</label>
      <textarea id="bio" maxlength="150"
        placeholder="Mon aventure..."></textarea>

      <button type="submit">
        ENREGISTRER MON PROFIL
      </button>

      <p id="profileStatus" role="status"></p>

    </form>

    <p>Profil personnel local</p>
  `;

  const style = document.createElement("style");

  style.textContent = `
    #profileForm {
      display:grid;
      gap:14px;
      text-align:left;
      margin-top:20px;
    }

    #profileForm label {
      color:#ffdf80;
      font-weight:bold;
    }

    #profileForm input,
    #profileForm select,
    #profileForm textarea {
      width:100%;
      padding:15px;
      border-radius:16px;
      border:1px solid #ffdf8055;
      background:#08182b;
      color:white;
      font-size:16px;
      box-sizing:border-box;
    }

    #profileForm button {
      background:linear-gradient(120deg,
        #ffb842,#fff0a5);
      color:#101a27;
      padding:16px;
      border-radius:30px;
      font-weight:900;
      box-shadow:0 0 20px #ffc65355;
    }

    #profileStatus {
      color:#62e8a4;
      text-align:center;
    }
  `;

  document.head.appendChild(style);

  const pseudo = document.getElementById("pseudo");
  const character = document.getElementById("character");
  const bio = document.getElementById("bio");
  const status = document.getElementById("profileStatus");

  try {
    const saved = JSON.parse(
      localStorage.getItem("grandLineProfile") || "{}"
    );

    pseudo.value = saved.pseudo || "";
    character.value = saved.character || "Dragon";
    bio.value = saved.bio || "";

  } catch {
    status.textContent = "Profil non disponible.";
  }

  document.getElementById("profileForm")
    .addEventListener("submit", function(event) {

      event.preventDefault();

      if (!pseudo.value.trim()) {
        status.textContent = "Choisis un pseudo.";
        return;
      }

      const profile = {
        pseudo: pseudo.value.trim(),
        character: character.value,
        bio: bio.value.trim()
      };

      try {
        localStorage.setItem(
          "grandLineProfile",
          JSON.stringify(profile)
        );

        status.textContent = "Profil enregistre !";

      } catch {
        status.textContent = "Sauvegarde impossible.";
      }

    });
}
