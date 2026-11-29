---
title: Escape Game
publishDate: 2020-03-02 00:00:00
img: /assets/escapegame.png
img_alt: Web interface to remotely manage an escape game, built in partnership with the French Navy
description: |
  In this project, I built a web interface that lets administrators run an escape game automatically, manually or through random scenarios.
order: 7
tags:
  - HTML / CSS
  - JS
  - PHP
---

## BTS SNIR project (two-year technical degree)

> Context

During my BTS SNIR at Lycée Louis Armand, I worked on an escape game project in partnership with the French Navy and its new ship, the Antares. Vocational students handled the physical installation and welding for the game's missions, as well as Python scripting for each task.

Their work included designing and setting up the game room and the different missions, such as the command and communication stations, the safe and the damage scenarios.

The original problem was that missions started independently, with no way to control them remotely. The programs only ran when the compiler was plugged into the Raspberry Pi next to each mission.

That meant someone had to stand by every mission, which kept players from fully enjoying the game.

> My contribution

My part was to build the escape game's web interface. That included the login system, team creation and mission management depending on the selected mode (automatic, manual or random scenario). The interface lets administrators control the game smoothly and adjust it in real time to improve the players' experience. To keep development efficient, I used VirtualBox virtual machines, which let me test and deploy the web interface in a safe, isolated environment.

You can browse the full code on <a href="https://github.com/Rayane-94/Projet-Escape-Game">GitHub</a>.

> The missions

The escape game has six main missions, each depending on the others, plus two extra "damage" missions that can be triggered at any time if players progress too quickly.

The missions run in this order:

1. Unlock the control desk

2. Command station

3. Safe

4. Jammer

5. Challenges

6. Damage (if needed to slow players down)

As you can see in the image above, the missions follow a precise order. The numbering shows the progression through the different stations over time. The first mission is the control desk, while the sixth is dedicated to the damage scenarios.

> Team split

This was a three-person project. My part was the web interface, another team member built the REST API in PHP, and the third adapted the Raspberry Pi Python scripts to support random scenarios.

This hands-on project let me apply what I learned during my BTS, and I'm proud that the interface was well received by the escape game's managers and my teachers. It made it possible to run the game remotely and get the school's students involved.
