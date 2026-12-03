
"use strict";

const communityLink = document.createElement("a");

communityLink.href =
  "./communaute.html";

communityLink.textContent =
  "COMMUNAUTE GRAND LINE";

communityLink.style.cssText = `
  display:block;
  text-align:center;
  padding:16px;
  margin:16px;
  border-radius:30px;
  background:linear-gradient(
    120deg,#ffb842,#fff0a5
  );
  color:#081426;
  font-weight:900;
  text-decoration:none;
  box-shadow:0 0 20px #ffc65366;
`;

const profile = document.getElementById("profile");

if(profile){
  profile.appendChild(communityLink);
}
