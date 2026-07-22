---
title: "Spectral Martial"
slug: "spectal-martial"
summary: "2D Multiplayer Fighting Game with characters base on Vietnamese folk lore"
tags: ["Godot"]
featured: true
---




## Overview
Game that was made in a small team, for a game development class. Our game turned into a high action 2D Fighting game, taking inspriation from many other games like Street Fighter III: Third Strike, BlazBlue Centralfiction and Guilty Gear -Strive. This game was done in collaboration with an art student from another university, who helped with animations and backgrounds


## Mechanics

Fighting games have an extremly high amount of systems, meaning that there were alot of components that needed to be written and integrated including

- Player Finite State Machine
- Input Buffer and Motion Inputs
- Hit Registration
- Move/Attack Management

Here are some of the more complicated systems that we had to make:

## State Machine
When writing the state machine for the player, leveraged the Node system in Godot by making all states a child node of the state machine, and made the state machine track which state we are currently in and process the state each frame

There was a lot of repeat code and we had to concider how we can simplify this so that we are writing less boiler plate, which we achieved in two ways.

### State Composition
We made Individual states have children that were the components of state, so smaller, common behavior could be made into components and used across states. Some of these states required no setup help besides the player, such as being affected by gravity or friction. In other words, these states were passive. Passive states could be added, and the state itself would handle the rest. Other states required some extra help to set up. The most commonly used by far was the InputComponent, which would change the player's state if they changed their input.

This InputComponent would used on more than half of the states, and required defining every single input, state pair, which defeats the point of using this component. This led to a system that leveraged this component

### Move Definitions
Using Godot's Resource system, we defined a player `MoveList` and set of `Move`s. A move was defined as anystate that can accessed from player input. Each Move also has a `MetaState`, which defined what meta state could this moved be accessed from. A Meta State would be anything like `grounded`, `airborne`, or `flying`. Now, we can load all `Moves` that are in the same meta state as the current state. Now we can just define the `MoveList` with all needed states, then these input state transitions would be handled

While this system was better than what we had, it was still not ideal. It lead to a lot of small files that linked to other small files, which eventually became really hard to manage. 

A better approach that I have used since is an intent system, where you decouple the input from the action that the player wants to perform. For example, a player can intend to do a light attack regardless of if they are walking, flying, falling, or being hit. Then, we can just map intents to states. This would let the intent to light attack be mapped to standing light if we are walking, air light if we are flying or falling, or nothing if we are being hit. This system massively cuts down on the amount of coupling, which is why I have since used this system instead.

## Pushboxes

Players need to not go past each other. However, we can't leverage Godot's physics engine, since the only way it can handle collisions with the movement system we had at this point, is to stop the character. We needed characters to maintain their velocity towards the opponent, and push the opponent back with their velocity.
This could be fixed by using godot's `move_and_collide` function, which will apply movement to the player, but if the player collides, the character stops, and you are forced to handle the collision. Instead, we used `move_and_slide`, which would make players lose all velocity towards the normal of the collision, making them slide against the collider. With our time contraints, it was not feasible to rewrite the entire movement system. Insead, we made pushboxes and changed how velocity for the player worked. Velocity was made of two components, `velocity` and `impulse_velocity`. `velocity` works exactly as you would expect, and it was the only way states could interact with `velocity`. `impulse_velocity` was effectivly a seperate component of velocity with ridiculusly high frition (over 200,000 m/s^2), If two players were colliding, this `impulse_velocity` increaced at least 200 m/s per frame, in shortest distance. This worked, but had some consequences. If two players were just running at each other, they would effectively bounce aganist each other, where we would normally see them just move in the direction of higher speed in other games. This was the comprimise that we had to make, except in the corner

#### The exception to the rule
In almost all fighting games, the player that hits the edge of the stage (called the corner) first, will not ever be pushed out, unless the opponent used a move that specifically *steals* the corner. With the pushbox system as it is, the opponent could jump such that they would collide with the player in the corner, force pushback that made the cornered players position slighly outside of the corner, then the opponent would steal the corner. To fix this, we had to make the game would track who was in the corner, and apply completly diffrent rules if a player was cornered, by directly changing their position to move away from the corner normal. The only reason this worked is because a player could not pass the player, without hitting the wall, so we could just push them away from the wall, which won't work in the middle of the arena, since the direction we push them can change based on a lot of factors.






### End Result
By the end, we were able to make our game with all of the nessesary systems to have a complete game loop. We were able to make two characters with *barely* enough moves to have an engaging game. 


This project really tested my ability to communicate complex concepts, since fighting games have a a lot of termonology (see the [Fight Game Glossary](https://glossary.infil.net/)). We had really long meetings with our team's artist, who does not have a fighting game background, looking at attacks in other games, and explaining why moves are designed in specific ways. I also had to make sure that everyone on my team could tell what I was doing, and work with the code that I was writing, which led to a decent amount of documentation and rewrites.


Regardless, we were able to make our game, and have it be a engaging experience
