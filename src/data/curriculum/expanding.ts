import type { WeekPlan } from '../../types/curriculum'

/** Expanding track: 6 weeks (36-48 months) */
export const expandingWeeks: WeekPlan[] = [
  {
    "id": "expanding-w01",
    "track": "expanding",
    "weekNumber": 1,
    "title": "Story Time Talk",
    "theme": "Books And Stories",
    "ageBand": "36-48",
    "summary": "Short stories with simple wonder phrases, acting out pages, and retell play. Curiosity over correct answers.",
    "days": [
      {
        "id": "expanding-w01-d1",
        "dayIndex": 1,
        "title": "Picture Wonder",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Wonder aloud about a picture, then answer yourself if he does not. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "One rich picture book page.",
            "say": "What is that? Dog!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "What is that? Dog! with point. No pressure quiz.",
            "say": "What is that? Dog!",
            "wait": "Between question and your answer.",
            "celebrate": "Shared discovery voice.",
            "success": "Looking at the pictured target."
          },
          {
            "do": "Run \"Picture Wonder\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "What is that? Dog!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Shared discovery voice.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Picture Wonder\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w01-d1-b1",
            "title": "Picture Wonder",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Wonder aloud about a picture, then answer yourself if he does not.",
            "steps": [
              {
                "do": "One rich picture book page.",
                "say": "What is that? Dog!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "What is that? Dog! with point. No pressure quiz.",
                "say": "What is that? Dog!",
                "wait": "Between question and your answer.",
                "celebrate": "Shared discovery voice.",
                "success": "Looking at the pictured target."
              },
              {
                "do": "Run \"Picture Wonder\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "What is that? Dog!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Shared discovery voice.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Picture Wonder\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w01-d1-b2",
            "title": "Play Lab: Picture Wonder",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Picture Wonder\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Picture Wonder\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Picture Wonder\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "What is that? Dog!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Shared discovery voice.",
                "success": "Looking at the pictured target."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d1-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d1-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Picture Wonder\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "What is that? Dog!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d1-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d1-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Picture Wonder\" during a transition (doorway, hallway, couch sit).",
                "say": "What is that? Dog!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w01-d2",
        "dayIndex": 2,
        "title": "Oh No Page",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "After a problem page, narrate oh no and what happened simply. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Book with a mild problem.",
            "say": "Oh no! Baby fell.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Oh no! Baby fell. Pause for his reaction.",
            "say": "Oh no! Baby fell.",
            "wait": "For face or sound reaction.",
            "celebrate": "Turn page to comfort together.",
            "success": "Any reaction with you."
          },
          {
            "do": "Run \"Oh No Page\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Oh no! Baby fell.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Turn page to comfort together.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Oh No Page\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w01-d2-b1",
            "title": "Oh No Page",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "After a problem page, narrate oh no and what happened simply.",
            "steps": [
              {
                "do": "Book with a mild problem.",
                "say": "Oh no! Baby fell.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Oh no! Baby fell. Pause for his reaction.",
                "say": "Oh no! Baby fell.",
                "wait": "For face or sound reaction.",
                "celebrate": "Turn page to comfort together.",
                "success": "Any reaction with you."
              },
              {
                "do": "Run \"Oh No Page\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Oh no! Baby fell.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Turn page to comfort together.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Oh No Page\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w01-d2-b2",
            "title": "Play Lab: Oh No Page",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Oh No Page\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Oh No Page\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Oh No Page\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Oh no! Baby fell.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Turn page to comfort together.",
                "success": "Any reaction with you."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d2-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d2-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Oh No Page\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Oh no! Baby fell.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d2-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d2-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Oh No Page\" during a transition (doorway, hallway, couch sit).",
                "say": "Oh no! Baby fell.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w01-d3",
        "dayIndex": 3,
        "title": "Act One Page",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Act one page with toys after reading it. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Book plus 2 props.",
            "say": "Go bear! Sleep bear!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Read, act, offer him a prop turn.",
            "say": "Go bear! Sleep bear!",
            "wait": "After handing prop.",
            "celebrate": "Prop applause.",
            "success": "Moving a prop in the scene."
          },
          {
            "do": "Run \"Act One Page\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Go bear! Sleep bear!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Prop applause.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Act One Page\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w01-d3-b1",
            "title": "Act One Page",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Act one page with toys after reading it.",
            "steps": [
              {
                "do": "Book plus 2 props.",
                "say": "Go bear! Sleep bear!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Read, act, offer him a prop turn.",
                "say": "Go bear! Sleep bear!",
                "wait": "After handing prop.",
                "celebrate": "Prop applause.",
                "success": "Moving a prop in the scene."
              },
              {
                "do": "Run \"Act One Page\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Go bear! Sleep bear!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Prop applause.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Act One Page\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w01-d3-b2",
            "title": "Play Lab: Act One Page",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Act One Page\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Act One Page\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Act One Page\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Go bear! Sleep bear!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Prop applause.",
                "success": "Moving a prop in the scene."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d3-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d3-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Act One Page\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Go bear! Sleep bear!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d3-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d3-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Act One Page\" during a transition (doorway, hallway, couch sit).",
                "say": "Go bear! Sleep bear!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w01-d4",
        "dayIndex": 4,
        "title": "Feeling In Story",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Label happy or sad faces in the story once each. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Book with clear faces.",
            "say": "Happy. Sad.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Point, label feeling, match your face, wait.",
            "say": "Happy. Sad.",
            "wait": "For look to face.",
            "celebrate": "Make the matching face together.",
            "success": "Looking at story faces."
          },
          {
            "do": "Run \"Feeling In Story\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Happy. Sad.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Make the matching face together.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Feeling In Story\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w01-d4-b1",
            "title": "Feeling In Story",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Label happy or sad faces in the story once each.",
            "steps": [
              {
                "do": "Book with clear faces.",
                "say": "Happy. Sad.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Point, label feeling, match your face, wait.",
                "say": "Happy. Sad.",
                "wait": "For look to face.",
                "celebrate": "Make the matching face together.",
                "success": "Looking at story faces."
              },
              {
                "do": "Run \"Feeling In Story\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Happy. Sad.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Make the matching face together.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Feeling In Story\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w01-d4-b2",
            "title": "Play Lab: Feeling In Story",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Feeling In Story\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Feeling In Story\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Feeling In Story\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Happy. Sad.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Make the matching face together.",
                "success": "Looking at story faces."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d4-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d4-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Feeling In Story\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Happy. Sad.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d4-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d4-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Feeling In Story\" during a transition (doorway, hallway, couch sit).",
                "say": "Happy. Sad.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w01-d5",
        "dayIndex": 5,
        "title": "What Next Pause",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Before turning, ask what next, pause, then reveal. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Familiar book.",
            "say": "What next?",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "What next? pause, turn, narrate.",
            "say": "What next?",
            "wait": "Before the turn.",
            "celebrate": "Reveal excitement.",
            "success": "Anticipation look to the page edge."
          },
          {
            "do": "Run \"What Next Pause\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "What next?",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Reveal excitement.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"What Next Pause\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w01-d5-b1",
            "title": "What Next Pause",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Before turning, ask what next, pause, then reveal.",
            "steps": [
              {
                "do": "Familiar book.",
                "say": "What next?",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "What next? pause, turn, narrate.",
                "say": "What next?",
                "wait": "Before the turn.",
                "celebrate": "Reveal excitement.",
                "success": "Anticipation look to the page edge."
              },
              {
                "do": "Run \"What Next Pause\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "What next?",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Reveal excitement.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"What Next Pause\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w01-d5-b2",
            "title": "Play Lab: What Next Pause",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"What Next Pause\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"What Next Pause\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"What Next Pause\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "What next?",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Reveal excitement.",
                "success": "Anticipation look to the page edge."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d5-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d5-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"What Next Pause\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "What next?",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d5-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d5-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"What Next Pause\" during a transition (doorway, hallway, couch sit).",
                "say": "What next?",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w01-d6",
        "dayIndex": 6,
        "title": "Retell With Two Props",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Retell the story with two props in order. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Two props from the book.",
            "say": "First dog. Next car.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "First, next, using props, invite his move.",
            "say": "First dog. Next car.",
            "wait": "Between props.",
            "celebrate": "Story done bow.",
            "success": "Moving one prop in order."
          },
          {
            "do": "Run \"Retell With Two Props\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "First dog. Next car.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Story done bow.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Retell With Two Props\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w01-d6-b1",
            "title": "Retell With Two Props",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Retell the story with two props in order.",
            "steps": [
              {
                "do": "Two props from the book.",
                "say": "First dog. Next car.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "First, next, using props, invite his move.",
                "say": "First dog. Next car.",
                "wait": "Between props.",
                "celebrate": "Story done bow.",
                "success": "Moving one prop in order."
              },
              {
                "do": "Run \"Retell With Two Props\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "First dog. Next car.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Story done bow.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Retell With Two Props\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w01-d6-b2",
            "title": "Play Lab: Retell With Two Props",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Retell With Two Props\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Retell With Two Props\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Retell With Two Props\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "First dog. Next car.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Story done bow.",
                "success": "Moving one prop in order."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d6-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d6-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Retell With Two Props\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "First dog. Next car.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d6-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d6-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Retell With Two Props\" during a transition (doorway, hallway, couch sit).",
                "say": "First dog. Next car.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w01-d7",
        "dayIndex": 7,
        "title": "Favorite Book Lead",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Same favorite book; let him lead page turns and hotspots. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Winner book only.",
            "say": "Labels on his interest only.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Follow his focus with short language.",
            "say": "Labels on his interest only.",
            "wait": "Whenever he pauses.",
            "celebrate": "End while still happy.",
            "success": "Him leading the book time."
          },
          {
            "do": "Run \"Favorite Book Lead\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Labels on his interest only.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "End while still happy.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Favorite Book Lead\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w01-d7-b1",
            "title": "Favorite Book Lead",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Same favorite book; let him lead page turns and hotspots.",
            "steps": [
              {
                "do": "Winner book only.",
                "say": "Labels on his interest only.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Follow his focus with short language.",
                "say": "Labels on his interest only.",
                "wait": "Whenever he pauses.",
                "celebrate": "End while still happy.",
                "success": "Him leading the book time."
              },
              {
                "do": "Run \"Favorite Book Lead\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Labels on his interest only.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "End while still happy.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Favorite Book Lead\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w01-d7-b2",
            "title": "Play Lab: Favorite Book Lead",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Favorite Book Lead\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Favorite Book Lead\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Favorite Book Lead\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Labels on his interest only.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "End while still happy.",
                "success": "Him leading the book time."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d7-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d7-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Favorite Book Lead\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Labels on his interest only.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w01-d7-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w01-d7-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Favorite Book Lead\" during a transition (doorway, hallway, couch sit).",
                "say": "Labels on his interest only.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      }
    ],
    "projects": [
      {
        "id": "expanding-w01-p1",
        "title": "Story Prop Box",
        "durationMin": 12,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Favorite book",
          "2 related toys"
        ],
        "why": "Props make stories interactive and memorable.",
        "steps": [
          {
            "do": "Box with book and props.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Read lightly, act, retell with props.",
            "say": "Story words tied to props.",
            "wait": "On his prop turns.",
            "celebrate": "Box parade.",
            "success": "Using one prop in retell."
          },
          {
            "do": "Hide a prop for where is hunt mid-story.",
            "say": "Story words tied to props.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Box parade.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Box on bookshelf.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w01-p2",
        "title": "Make A Mini Book",
        "durationMin": 14,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Paper",
          "Family photos",
          "Tape"
        ],
        "why": "Personal stories boost engagement and name language.",
        "steps": [
          {
            "do": "Three-page photo book.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Read names and simple actions on each page.",
            "say": "Mama cooks. Dada waves. Baby sleeps.",
            "wait": "On each page.",
            "celebrate": "Hugs with real people if nearby.",
            "success": "Attending to two pages."
          },
          {
            "do": "Act one page in the kitchen or doorway.",
            "say": "Mama cooks. Dada waves. Baby sleeps.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Hugs with real people if nearby.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Book in bedtime stack.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w01-p3",
        "title": "Story Walk Stickers",
        "durationMin": 16,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Paper path",
          "3 stickers",
          "Simple drawn scenes"
        ],
        "why": "A sticker path supports first, next, last retell talk.",
        "steps": [
          {
            "do": "Three scene circles in a path.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Tell first next last while placing stickers.",
            "say": "First... next... last!",
            "wait": "Before each sticker.",
            "celebrate": "Path complete cheer.",
            "success": "Placing two stickers with you."
          },
          {
            "do": "He chooses sticker order by pointing.",
            "say": "First... next... last!",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Path complete cheer.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Hang path on fridge.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      }
    ]
  },
  {
    "id": "expanding-w02",
    "track": "expanding",
    "weekNumber": 2,
    "title": "Questions And Categories",
    "theme": "Thinking Words",
    "ageBand": "36-48",
    "summary": "Simple who and what games, sorting, and where searches. Keep answers modeled and pressure low.",
    "days": [
      {
        "id": "expanding-w02-d1",
        "dayIndex": 1,
        "title": "Mystery Bag What",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Pull from a bag, ask what is it, then answer with the label. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Opaque bag, familiar objects.",
            "say": "What is it? Ball!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "What is it? pause, Ball!, play.",
            "say": "What is it? Ball!",
            "wait": "Before you answer.",
            "celebrate": "Object play.",
            "success": "Curiosity toward the reveal."
          },
          {
            "do": "Run \"Mystery Bag What\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "What is it? Ball!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Object play.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Mystery Bag What\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w02-d1-b1",
            "title": "Mystery Bag What",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Pull from a bag, ask what is it, then answer with the label.",
            "steps": [
              {
                "do": "Opaque bag, familiar objects.",
                "say": "What is it? Ball!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "What is it? pause, Ball!, play.",
                "say": "What is it? Ball!",
                "wait": "Before you answer.",
                "celebrate": "Object play.",
                "success": "Curiosity toward the reveal."
              },
              {
                "do": "Run \"Mystery Bag What\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "What is it? Ball!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Object play.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Mystery Bag What\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w02-d1-b2",
            "title": "Play Lab: Mystery Bag What",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Mystery Bag What\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Mystery Bag What\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Mystery Bag What\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "What is it? Ball!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Object play.",
                "success": "Curiosity toward the reveal."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d1-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d1-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Mystery Bag What\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "What is it? Ball!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d1-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d1-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Mystery Bag What\" during a transition (doorway, hallway, couch sit).",
                "say": "What is it? Ball!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w02-d2",
        "dayIndex": 2,
        "title": "Who Is It Photo",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Family photo who questions answered with names. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Two to three photos.",
            "say": "Who is it? Mama!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Who is it? Mama! with point.",
            "say": "Who is it? Mama!",
            "wait": "Between question and answer.",
            "celebrate": "Wave to photo.",
            "success": "Looking at the correct face with you."
          },
          {
            "do": "Run \"Who Is It Photo\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Who is it? Mama!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Wave to photo.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Who Is It Photo\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w02-d2-b1",
            "title": "Who Is It Photo",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Family photo who questions answered with names.",
            "steps": [
              {
                "do": "Two to three photos.",
                "say": "Who is it? Mama!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Who is it? Mama! with point.",
                "say": "Who is it? Mama!",
                "wait": "Between question and answer.",
                "celebrate": "Wave to photo.",
                "success": "Looking at the correct face with you."
              },
              {
                "do": "Run \"Who Is It Photo\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Who is it? Mama!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Wave to photo.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Who Is It Photo\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w02-d2-b2",
            "title": "Play Lab: Who Is It Photo",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Who Is It Photo\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Who Is It Photo\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Who Is It Photo\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Who is it? Mama!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Wave to photo.",
                "success": "Looking at the correct face with you."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d2-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d2-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Who Is It Photo\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Who is it? Mama!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d2-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d2-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Who Is It Photo\" during a transition (doorway, hallway, couch sit).",
                "say": "Who is it? Mama!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w02-d3",
        "dayIndex": 3,
        "title": "Food Or Toy Sort",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Sort into two piles with food and toy labels. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Mixed items, two hoops or mats.",
            "say": "Food. Toy.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Label category as you sort, offer him an item to place.",
            "say": "Food. Toy.",
            "wait": "After handing an item.",
            "celebrate": "Sort finish shake.",
            "success": "Placing an item on a mat."
          },
          {
            "do": "Run \"Food Or Toy Sort\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Food. Toy.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Sort finish shake.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Food Or Toy Sort\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w02-d3-b1",
            "title": "Food Or Toy Sort",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Sort into two piles with food and toy labels.",
            "steps": [
              {
                "do": "Mixed items, two hoops or mats.",
                "say": "Food. Toy.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Label category as you sort, offer him an item to place.",
                "say": "Food. Toy.",
                "wait": "After handing an item.",
                "celebrate": "Sort finish shake.",
                "success": "Placing an item on a mat."
              },
              {
                "do": "Run \"Food Or Toy Sort\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Food. Toy.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Sort finish shake.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Food Or Toy Sort\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w02-d3-b2",
            "title": "Play Lab: Food Or Toy Sort",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Food Or Toy Sort\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Food Or Toy Sort\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Food Or Toy Sort\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Food. Toy.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Sort finish shake.",
                "success": "Placing an item on a mat."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d3-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d3-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Food Or Toy Sort\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Food. Toy.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d3-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d3-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Food Or Toy Sort\" during a transition (doorway, hallway, couch sit).",
                "say": "Food. Toy.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w02-d4",
        "dayIndex": 4,
        "title": "Where Shoe Search",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Where shoe search together with there payoff. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Shoe half-hidden.",
            "say": "Where shoe? There!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Where shoe? search, There!",
            "say": "Where shoe? There!",
            "wait": "During search.",
            "celebrate": "Shoe stomp.",
            "success": "Helping look."
          },
          {
            "do": "Run \"Where Shoe Search\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Where shoe? There!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Shoe stomp.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Where Shoe Search\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w02-d4-b1",
            "title": "Where Shoe Search",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Where shoe search together with there payoff.",
            "steps": [
              {
                "do": "Shoe half-hidden.",
                "say": "Where shoe? There!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Where shoe? search, There!",
                "say": "Where shoe? There!",
                "wait": "During search.",
                "celebrate": "Shoe stomp.",
                "success": "Helping look."
              },
              {
                "do": "Run \"Where Shoe Search\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Where shoe? There!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Shoe stomp.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Where Shoe Search\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w02-d4-b2",
            "title": "Play Lab: Where Shoe Search",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Where Shoe Search\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Where Shoe Search\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Where Shoe Search\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Where shoe? There!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Shoe stomp.",
                "success": "Helping look."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d4-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d4-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Where Shoe Search\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Where shoe? There!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d4-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d4-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Where Shoe Search\" during a transition (doorway, hallway, couch sit).",
                "say": "Where shoe? There!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w02-d5",
        "dayIndex": 5,
        "title": "Same Different Pair",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Two spoons vs spoon and car; label same and different simply. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Two spoons and a car.",
            "say": "Same. Different.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Same spoons. Different car. Keep it playful.",
            "say": "Same. Different.",
            "wait": "For looking between items.",
            "celebrate": "Mix them up and laugh.",
            "success": "Attending to the comparison."
          },
          {
            "do": "Run \"Same Different Pair\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Same. Different.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Mix them up and laugh.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Same Different Pair\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w02-d5-b1",
            "title": "Same Different Pair",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Two spoons vs spoon and car; label same and different simply.",
            "steps": [
              {
                "do": "Two spoons and a car.",
                "say": "Same. Different.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Same spoons. Different car. Keep it playful.",
                "say": "Same. Different.",
                "wait": "For looking between items.",
                "celebrate": "Mix them up and laugh.",
                "success": "Attending to the comparison."
              },
              {
                "do": "Run \"Same Different Pair\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Same. Different.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Mix them up and laugh.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Same Different Pair\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w02-d5-b2",
            "title": "Play Lab: Same Different Pair",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Same Different Pair\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Same Different Pair\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Same Different Pair\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Same. Different.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Mix them up and laugh.",
                "success": "Attending to the comparison."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d5-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d5-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Same Different Pair\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Same. Different.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d5-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d5-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Same Different Pair\" during a transition (doorway, hallway, couch sit).",
                "say": "Same. Different.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w02-d6",
        "dayIndex": 6,
        "title": "Why Soft Model",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Ask a soft why and answer it yourself. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Coat on because cold, or similar real reason.",
            "say": "Why coat? Cold!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Why coat? Cold outside.",
            "say": "Why coat? Cold!",
            "wait": "Briefly before answering.",
            "celebrate": "Cozy coat hug.",
            "success": "Listening to the because without needing to answer."
          },
          {
            "do": "Run \"Why Soft Model\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Why coat? Cold!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Cozy coat hug.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Why Soft Model\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w02-d6-b1",
            "title": "Why Soft Model",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Ask a soft why and answer it yourself.",
            "steps": [
              {
                "do": "Coat on because cold, or similar real reason.",
                "say": "Why coat? Cold!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Why coat? Cold outside.",
                "say": "Why coat? Cold!",
                "wait": "Briefly before answering.",
                "celebrate": "Cozy coat hug.",
                "success": "Listening to the because without needing to answer."
              },
              {
                "do": "Run \"Why Soft Model\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Why coat? Cold!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Cozy coat hug.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Why Soft Model\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w02-d6-b2",
            "title": "Play Lab: Why Soft Model",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Why Soft Model\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Why Soft Model\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Why Soft Model\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Why coat? Cold!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Cozy coat hug.",
                "success": "Listening to the because without needing to answer."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d6-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d6-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Why Soft Model\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Why coat? Cold!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d6-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d6-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Why Soft Model\" during a transition (doorway, hallway, couch sit).",
                "say": "Why coat? Cold!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w02-d7",
        "dayIndex": 7,
        "title": "Animals Vs Vehicles",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Sort animals and vehicles into two groups. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Mixed toys, two mats.",
            "say": "Animal. Car.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Animal mat, car mat, invite placements.",
            "say": "Animal. Car.",
            "wait": "On his turn to place.",
            "celebrate": "Group roar and vroom.",
            "success": "One correct-ish placement with help okay."
          },
          {
            "do": "Run \"Animals Vs Vehicles\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Animal. Car.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Group roar and vroom.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Animals Vs Vehicles\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w02-d7-b1",
            "title": "Animals Vs Vehicles",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Sort animals and vehicles into two groups.",
            "steps": [
              {
                "do": "Mixed toys, two mats.",
                "say": "Animal. Car.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Animal mat, car mat, invite placements.",
                "say": "Animal. Car.",
                "wait": "On his turn to place.",
                "celebrate": "Group roar and vroom.",
                "success": "One correct-ish placement with help okay."
              },
              {
                "do": "Run \"Animals Vs Vehicles\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Animal. Car.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Group roar and vroom.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Animals Vs Vehicles\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w02-d7-b2",
            "title": "Play Lab: Animals Vs Vehicles",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Animals Vs Vehicles\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Animals Vs Vehicles\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Animals Vs Vehicles\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Animal. Car.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Group roar and vroom.",
                "success": "One correct-ish placement with help okay."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d7-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d7-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Animals Vs Vehicles\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Animal. Car.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w02-d7-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w02-d7-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Animals Vs Vehicles\" during a transition (doorway, hallway, couch sit).",
                "say": "Animal. Car.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      }
    ],
    "projects": [
      {
        "id": "expanding-w02-p1",
        "title": "Sort Mat Gym",
        "durationMin": 12,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Two hoops or tape squares",
          "Mixed toys"
        ],
        "why": "Categories build flexible language.",
        "steps": [
          {
            "do": "Two labeled mats.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Sort 6 items with category words and choices.",
            "say": "Food or toy?",
            "wait": "For placement.",
            "celebrate": "Mats high five.",
            "success": "Four placements attempted."
          },
          {
            "do": "Add a third category if flying.",
            "say": "Food or toy?",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Mats high five.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Toys vacation in a bin.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w02-p2",
        "title": "Mystery Bag Show",
        "durationMin": 14,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Opaque bag",
          "Familiar objects"
        ],
        "why": "Touch and name without pressure.",
        "steps": [
          {
            "do": "5 objects in bag.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Feel, what is it, reveal, name, play seconds, next.",
            "say": "What is it? Keys!",
            "wait": "Before reveal.",
            "celebrate": "Reveal drumroll.",
            "success": "Enjoying three reveals."
          },
          {
            "do": "He drops the next mystery in for you.",
            "say": "What is it? Keys!",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Reveal drumroll.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Bag empty, objects free play.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w02-p3",
        "title": "Who Lives Here Board",
        "durationMin": 16,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Paper house",
          "Family photos",
          "Tape"
        ],
        "why": "Who questions become a home-made game.",
        "steps": [
          {
            "do": "House drawing with photo windows.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Who lives here? open flap, name, wave.",
            "say": "Who lives here? Dada!",
            "wait": "Before opening flap.",
            "celebrate": "Window wave.",
            "success": "Two windows opened with you."
          },
          {
            "do": "Knock knock before each open.",
            "say": "Who lives here? Dada!",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Window wave.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "House on the fridge.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      }
    ]
  },
  {
    "id": "expanding-w03",
    "track": "expanding",
    "weekNumber": 3,
    "title": "Longer Pretend Plots",
    "theme": "Pretend Sequences",
    "ageBand": "36-48",
    "summary": "String pretend steps into short plots: cook then eat then sleep. Sequences grow language and memory together.",
    "days": [
      {
        "id": "expanding-w03-d1",
        "dayIndex": 1,
        "title": "Cook Eat Sleep",
        "durationMin": 60,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "goal": "Three-step teddy care: cook, eat, sleep. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Bowl, spoon, blanket, teddy.",
            "say": "Cook. Eat. Sleep.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Do each step with a word, pause for his turn each time.",
            "say": "Cook. Eat. Sleep.",
            "wait": "Between steps.",
            "celebrate": "Teddy snore joke.",
            "success": "Joining two steps."
          },
          {
            "do": "Run \"Cook Eat Sleep\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Cook. Eat. Sleep.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Teddy snore joke.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Cook Eat Sleep\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w03-d1-b1",
            "title": "Cook Eat Sleep",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "play",
              "words",
              "listening"
            ],
            "goal": "Three-step teddy care: cook, eat, sleep.",
            "steps": [
              {
                "do": "Bowl, spoon, blanket, teddy.",
                "say": "Cook. Eat. Sleep.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Do each step with a word, pause for his turn each time.",
                "say": "Cook. Eat. Sleep.",
                "wait": "Between steps.",
                "celebrate": "Teddy snore joke.",
                "success": "Joining two steps."
              },
              {
                "do": "Run \"Cook Eat Sleep\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Cook. Eat. Sleep.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Teddy snore joke.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Cook Eat Sleep\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w03-d1-b2",
            "title": "Play Lab: Cook Eat Sleep",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Cook Eat Sleep\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Cook Eat Sleep\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Cook Eat Sleep\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Cook. Eat. Sleep.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Teddy snore joke.",
                "success": "Joining two steps."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d1-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d1-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Cook Eat Sleep\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Cook. Eat. Sleep.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d1-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d1-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Cook Eat Sleep\" during a transition (doorway, hallway, couch sit).",
                "say": "Cook. Eat. Sleep.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (play).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          }
        ]
      },
      {
        "id": "expanding-w03-d2",
        "dayIndex": 2,
        "title": "Store Then Home",
        "durationMin": 60,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "goal": "Buy play food, then go home and eat. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Bag, play food, home corner.",
            "say": "Buy apple. Go home. Eat.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Buy, go home, eat sequence.",
            "say": "Buy apple. Go home. Eat.",
            "wait": "At each location.",
            "celebrate": "Dinner ding.",
            "success": "Moving items across the plot."
          },
          {
            "do": "Run \"Store Then Home\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Buy apple. Go home. Eat.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Dinner ding.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Store Then Home\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w03-d2-b1",
            "title": "Store Then Home",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "play",
              "words",
              "listening"
            ],
            "goal": "Buy play food, then go home and eat.",
            "steps": [
              {
                "do": "Bag, play food, home corner.",
                "say": "Buy apple. Go home. Eat.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Buy, go home, eat sequence.",
                "say": "Buy apple. Go home. Eat.",
                "wait": "At each location.",
                "celebrate": "Dinner ding.",
                "success": "Moving items across the plot."
              },
              {
                "do": "Run \"Store Then Home\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Buy apple. Go home. Eat.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Dinner ding.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Store Then Home\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w03-d2-b2",
            "title": "Play Lab: Store Then Home",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Store Then Home\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Store Then Home\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Store Then Home\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Buy apple. Go home. Eat.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Dinner ding.",
                "success": "Moving items across the plot."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d2-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d2-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Store Then Home\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Buy apple. Go home. Eat.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d2-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d2-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Store Then Home\" during a transition (doorway, hallway, couch sit).",
                "say": "Buy apple. Go home. Eat.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (play).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          }
        ]
      },
      {
        "id": "expanding-w03-d3",
        "dayIndex": 3,
        "title": "Doctor Then Hug",
        "durationMin": 60,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "goal": "Teddy ow, bandage, all better, hug. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Clinic supplies.",
            "say": "Ow. Bandage. All better. Hug.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Four beats with handoffs.",
            "say": "Ow. Bandage. All better. Hug.",
            "wait": "On handoffs.",
            "celebrate": "Teddy dance.",
            "success": "One caregiving action."
          },
          {
            "do": "Run \"Doctor Then Hug\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Ow. Bandage. All better. Hug.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Teddy dance.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Doctor Then Hug\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w03-d3-b1",
            "title": "Doctor Then Hug",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "play",
              "words",
              "listening"
            ],
            "goal": "Teddy ow, bandage, all better, hug.",
            "steps": [
              {
                "do": "Clinic supplies.",
                "say": "Ow. Bandage. All better. Hug.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Four beats with handoffs.",
                "say": "Ow. Bandage. All better. Hug.",
                "wait": "On handoffs.",
                "celebrate": "Teddy dance.",
                "success": "One caregiving action."
              },
              {
                "do": "Run \"Doctor Then Hug\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Ow. Bandage. All better. Hug.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Teddy dance.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Doctor Then Hug\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w03-d3-b2",
            "title": "Play Lab: Doctor Then Hug",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Doctor Then Hug\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Doctor Then Hug\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Doctor Then Hug\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Ow. Bandage. All better. Hug.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Teddy dance.",
                "success": "One caregiving action."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d3-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d3-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Doctor Then Hug\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Ow. Bandage. All better. Hug.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d3-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d3-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Doctor Then Hug\" during a transition (doorway, hallway, couch sit).",
                "say": "Ow. Bandage. All better. Hug.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (play).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          }
        ]
      },
      {
        "id": "expanding-w03-d4",
        "dayIndex": 4,
        "title": "Car Wash Then Drive",
        "durationMin": 60,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "goal": "Wash car, then go to a destination. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Cloth, car, tape destination.",
            "say": "Wash car. Go store. Stop.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Wash, go store, stop.",
            "say": "Wash car. Go store. Stop.",
            "wait": "Between actions.",
            "celebrate": "Arrive cheer.",
            "success": "Helping wash or drive."
          },
          {
            "do": "Run \"Car Wash Then Drive\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Wash car. Go store. Stop.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Arrive cheer.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Car Wash Then Drive\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w03-d4-b1",
            "title": "Car Wash Then Drive",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "play",
              "words",
              "listening"
            ],
            "goal": "Wash car, then go to a destination.",
            "steps": [
              {
                "do": "Cloth, car, tape destination.",
                "say": "Wash car. Go store. Stop.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Wash, go store, stop.",
                "say": "Wash car. Go store. Stop.",
                "wait": "Between actions.",
                "celebrate": "Arrive cheer.",
                "success": "Helping wash or drive."
              },
              {
                "do": "Run \"Car Wash Then Drive\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Wash car. Go store. Stop.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Arrive cheer.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Car Wash Then Drive\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w03-d4-b2",
            "title": "Play Lab: Car Wash Then Drive",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Car Wash Then Drive\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Car Wash Then Drive\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Car Wash Then Drive\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Wash car. Go store. Stop.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Arrive cheer.",
                "success": "Helping wash or drive."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d4-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d4-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Car Wash Then Drive\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Wash car. Go store. Stop.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d4-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d4-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Car Wash Then Drive\" during a transition (doorway, hallway, couch sit).",
                "say": "Wash car. Go store. Stop.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (play).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          }
        ]
      },
      {
        "id": "expanding-w03-d5",
        "dayIndex": 5,
        "title": "Bath Then Bed For Doll",
        "durationMin": 60,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "goal": "Wash doll, dry, sleep. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Doll, cloth, blanket.",
            "say": "Wash. Dry. Sleep.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Wash, dry, sleep with pauses.",
            "say": "Wash. Dry. Sleep.",
            "wait": "Between.",
            "celebrate": "Night night whisper.",
            "success": "Helping one care step."
          },
          {
            "do": "Run \"Bath Then Bed For Doll\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Wash. Dry. Sleep.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Night night whisper.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Bath Then Bed For Doll\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w03-d5-b1",
            "title": "Bath Then Bed For Doll",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "play",
              "words",
              "listening"
            ],
            "goal": "Wash doll, dry, sleep.",
            "steps": [
              {
                "do": "Doll, cloth, blanket.",
                "say": "Wash. Dry. Sleep.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Wash, dry, sleep with pauses.",
                "say": "Wash. Dry. Sleep.",
                "wait": "Between.",
                "celebrate": "Night night whisper.",
                "success": "Helping one care step."
              },
              {
                "do": "Run \"Bath Then Bed For Doll\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Wash. Dry. Sleep.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Night night whisper.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Bath Then Bed For Doll\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w03-d5-b2",
            "title": "Play Lab: Bath Then Bed For Doll",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Bath Then Bed For Doll\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Bath Then Bed For Doll\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Bath Then Bed For Doll\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Wash. Dry. Sleep.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Night night whisper.",
                "success": "Helping one care step."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d5-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d5-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Bath Then Bed For Doll\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Wash. Dry. Sleep.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d5-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d5-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Bath Then Bed For Doll\" during a transition (doorway, hallway, couch sit).",
                "say": "Wash. Dry. Sleep.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (play).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          }
        ]
      },
      {
        "id": "expanding-w03-d6",
        "dayIndex": 6,
        "title": "Mail Then Open",
        "durationMin": 60,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "goal": "Deliver mail to a box, then open and show. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Shoebox mailbox, paper mail.",
            "say": "Mail in. Open. Show me!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Deliver, knock, open, show.",
            "say": "Mail in. Open. Show me!",
            "wait": "At mailbox.",
            "celebrate": "Mail surprise.",
            "success": "Putting mail in or opening."
          },
          {
            "do": "Run \"Mail Then Open\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Mail in. Open. Show me!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Mail surprise.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Mail Then Open\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w03-d6-b1",
            "title": "Mail Then Open",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "play",
              "words",
              "listening"
            ],
            "goal": "Deliver mail to a box, then open and show.",
            "steps": [
              {
                "do": "Shoebox mailbox, paper mail.",
                "say": "Mail in. Open. Show me!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Deliver, knock, open, show.",
                "say": "Mail in. Open. Show me!",
                "wait": "At mailbox.",
                "celebrate": "Mail surprise.",
                "success": "Putting mail in or opening."
              },
              {
                "do": "Run \"Mail Then Open\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Mail in. Open. Show me!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Mail surprise.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Mail Then Open\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w03-d6-b2",
            "title": "Play Lab: Mail Then Open",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Mail Then Open\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Mail Then Open\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Mail Then Open\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Mail in. Open. Show me!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Mail surprise.",
                "success": "Putting mail in or opening."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d6-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d6-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Mail Then Open\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Mail in. Open. Show me!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d6-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d6-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Mail Then Open\" during a transition (doorway, hallway, couch sit).",
                "say": "Mail in. Open. Show me!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (play).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          }
        ]
      },
      {
        "id": "expanding-w03-d7",
        "dayIndex": 7,
        "title": "Plot Remix Day",
        "durationMin": 60,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "goal": "Let him choose which pretend plot to run. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Two plot prop sets visible.",
            "say": "Doctor or store?",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Choice, then run chosen plot with him leading when possible.",
            "say": "Doctor or store?",
            "wait": "For choice.",
            "celebrate": "His plot becomes the main show.",
            "success": "Choosing and starting."
          },
          {
            "do": "Run \"Plot Remix Day\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Doctor or store?",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "His plot becomes the main show.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Plot Remix Day\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w03-d7-b1",
            "title": "Plot Remix Day",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "play",
              "words",
              "listening"
            ],
            "goal": "Let him choose which pretend plot to run.",
            "steps": [
              {
                "do": "Two plot prop sets visible.",
                "say": "Doctor or store?",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Choice, then run chosen plot with him leading when possible.",
                "say": "Doctor or store?",
                "wait": "For choice.",
                "celebrate": "His plot becomes the main show.",
                "success": "Choosing and starting."
              },
              {
                "do": "Run \"Plot Remix Day\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Doctor or store?",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "His plot becomes the main show.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Plot Remix Day\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w03-d7-b2",
            "title": "Play Lab: Plot Remix Day",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Plot Remix Day\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Plot Remix Day\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Plot Remix Day\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Doctor or store?",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "His plot becomes the main show.",
                "success": "Choosing and starting."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d7-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d7-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Plot Remix Day\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Doctor or store?",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w03-d7-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "play",
              "words"
            ]
          },
          {
            "id": "expanding-w03-d7-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Plot Remix Day\" during a transition (doorway, hallway, couch sit).",
                "say": "Doctor or store?",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (play).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "play",
              "words",
              "listening"
            ]
          }
        ]
      }
    ],
    "projects": [
      {
        "id": "expanding-w03-p1",
        "title": "Plot Card Chain",
        "durationMin": 12,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "materials": [
          "3 picture cards in order",
          "Matching props"
        ],
        "why": "Visual order supports longer pretend language.",
        "steps": [
          {
            "do": "Cards in first next last order.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Point through cards while acting with props.",
            "say": "First cook. Next eat. Last sleep.",
            "wait": "At each card.",
            "celebrate": "Chain complete sticker.",
            "success": "Two steps in order."
          },
          {
            "do": "Shuffle and fix the order together.",
            "say": "First cook. Next eat. Last sleep.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Chain complete sticker.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Cards clipped for reuse.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w03-p2",
        "title": "Restaurant Role Play",
        "durationMin": 14,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "materials": [
          "Paper menu with 2 foods",
          "Plate",
          "Play food"
        ],
        "why": "Ordering practice builds choice phrases and roles.",
        "steps": [
          {
            "do": "You are cook or customer first, then swap.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Order from menu, cook, serve, eat, all done.",
            "say": "Want apple? Here you go! All done.",
            "wait": "On order.",
            "celebrate": "Chef kiss silly.",
            "success": "Choosing a menu item."
          },
          {
            "do": "More sauce request mid-meal.",
            "say": "Want apple? Here you go! All done.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Chef kiss silly.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Kitchen closed sign.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w03-p3",
        "title": "Adventure Backpack Plot",
        "durationMin": 16,
        "skills": [
          "play",
          "words",
          "listening"
        ],
        "materials": [
          "Small backpack",
          "Map scribble",
          "Snack",
          "Toy binoculars or tubes"
        ],
        "why": "A backpack adventure creates a natural multi-step story.",
        "steps": [
          {
            "do": "Pack together with put in phrases.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Go walk, look, snack, go home sequence.",
            "say": "Go walk. Look! Eat snack. Go home.",
            "wait": "At each adventure beat.",
            "celebrate": "Home base high five.",
            "success": "Joining the outing steps."
          },
          {
            "do": "Find rock treasure mid-walk.",
            "say": "Go walk. Look! Eat snack. Go home.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Home base high five.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Unpack backpack with all done.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      }
    ]
  },
  {
    "id": "expanding-w04",
    "track": "expanding",
    "weekNumber": 4,
    "title": "Feelings And Friends",
    "theme": "Social Language",
    "ageBand": "36-48",
    "summary": "Name feelings gently, practice soft sorry, sharing starts, and friend greetings. Model more than you quiz.",
    "days": [
      {
        "id": "expanding-w04-d1",
        "dayIndex": 1,
        "title": "Happy Sad Mirror",
        "durationMin": 60,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "goal": "Make happy and sad faces with labels in a mirror. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Mirror time.",
            "say": "Happy. Sad. Happy.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Happy face, sad face, back to happy.",
            "say": "Happy. Sad. Happy.",
            "wait": "For copy tries.",
            "celebrate": "End happy together.",
            "success": "Looking at faces."
          },
          {
            "do": "Run \"Happy Sad Mirror\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Happy. Sad. Happy.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "End happy together.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Happy Sad Mirror\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w04-d1-b1",
            "title": "Happy Sad Mirror",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "play",
              "gestures"
            ],
            "goal": "Make happy and sad faces with labels in a mirror.",
            "steps": [
              {
                "do": "Mirror time.",
                "say": "Happy. Sad. Happy.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Happy face, sad face, back to happy.",
                "say": "Happy. Sad. Happy.",
                "wait": "For copy tries.",
                "celebrate": "End happy together.",
                "success": "Looking at faces."
              },
              {
                "do": "Run \"Happy Sad Mirror\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Happy. Sad. Happy.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "End happy together.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Happy Sad Mirror\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w04-d1-b2",
            "title": "Play Lab: Happy Sad Mirror",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Happy Sad Mirror\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Happy Sad Mirror\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Happy Sad Mirror\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Happy. Sad. Happy.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "End happy together.",
                "success": "Looking at faces."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d1-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d1-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Happy Sad Mirror\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Happy. Sad. Happy.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d1-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d1-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Happy Sad Mirror\" during a transition (doorway, hallway, couch sit).",
                "say": "Happy. Sad. Happy.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          }
        ]
      },
      {
        "id": "expanding-w04-d2",
        "dayIndex": 2,
        "title": "Teddy Is Sad",
        "durationMin": 60,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "goal": "Teddy feels sad, then gets a hug and feels happy. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Teddy and blanket.",
            "say": "Teddy sad. Hug. Teddy happy.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Sad teddy, hug, happy teddy.",
            "say": "Teddy sad. Hug. Teddy happy.",
            "wait": "Offer hug turn.",
            "celebrate": "Teddy smile voice.",
            "success": "Hugging teddy."
          },
          {
            "do": "Run \"Teddy Is Sad\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Teddy sad. Hug. Teddy happy.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Teddy smile voice.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Teddy Is Sad\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w04-d2-b1",
            "title": "Teddy Is Sad",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "play",
              "gestures"
            ],
            "goal": "Teddy feels sad, then gets a hug and feels happy.",
            "steps": [
              {
                "do": "Teddy and blanket.",
                "say": "Teddy sad. Hug. Teddy happy.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Sad teddy, hug, happy teddy.",
                "say": "Teddy sad. Hug. Teddy happy.",
                "wait": "Offer hug turn.",
                "celebrate": "Teddy smile voice.",
                "success": "Hugging teddy."
              },
              {
                "do": "Run \"Teddy Is Sad\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Teddy sad. Hug. Teddy happy.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Teddy smile voice.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Teddy Is Sad\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w04-d2-b2",
            "title": "Play Lab: Teddy Is Sad",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Teddy Is Sad\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Teddy Is Sad\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Teddy Is Sad\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Teddy sad. Hug. Teddy happy.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Teddy smile voice.",
                "success": "Hugging teddy."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d2-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d2-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Teddy Is Sad\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Teddy sad. Hug. Teddy happy.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d2-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d2-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Teddy Is Sad\" during a transition (doorway, hallway, couch sit).",
                "say": "Teddy sad. Hug. Teddy happy.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          }
        ]
      },
      {
        "id": "expanding-w04-d3",
        "dayIndex": 3,
        "title": "Soft Sorry Model",
        "durationMin": 60,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "goal": "If a bump happens, model soft sorry and help. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "During play, staged gentle bump with toys okay.",
            "say": "Sorry. All better.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Uh-oh, sorry, help all better.",
            "say": "Sorry. All better.",
            "wait": "After model for any copy.",
            "celebrate": "Repair hug.",
            "success": "Participating in repair."
          },
          {
            "do": "Run \"Soft Sorry Model\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Sorry. All better.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Repair hug.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Soft Sorry Model\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w04-d3-b1",
            "title": "Soft Sorry Model",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "play",
              "gestures"
            ],
            "goal": "If a bump happens, model soft sorry and help.",
            "steps": [
              {
                "do": "During play, staged gentle bump with toys okay.",
                "say": "Sorry. All better.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Uh-oh, sorry, help all better.",
                "say": "Sorry. All better.",
                "wait": "After model for any copy.",
                "celebrate": "Repair hug.",
                "success": "Participating in repair."
              },
              {
                "do": "Run \"Soft Sorry Model\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Sorry. All better.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Repair hug.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Soft Sorry Model\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w04-d3-b2",
            "title": "Play Lab: Soft Sorry Model",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Soft Sorry Model\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Soft Sorry Model\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Soft Sorry Model\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Sorry. All better.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Repair hug.",
                "success": "Participating in repair."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d3-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d3-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Soft Sorry Model\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Sorry. All better.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d3-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d3-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Soft Sorry Model\" during a transition (doorway, hallway, couch sit).",
                "say": "Sorry. All better.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          }
        ]
      },
      {
        "id": "expanding-w04-d4",
        "dayIndex": 4,
        "title": "Share Start Trade",
        "durationMin": 60,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "goal": "Practice a short trade as a share start, not forced giving away. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Two toys, one preferred.",
            "say": "Share. Trade!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Trade briefly, return, keep it fair and light.",
            "say": "Share. Trade!",
            "wait": "Open palm without grabbing.",
            "celebrate": "Fair trade cheer.",
            "success": "Any momentary release."
          },
          {
            "do": "Run \"Share Start Trade\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Share. Trade!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Fair trade cheer.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Share Start Trade\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w04-d4-b1",
            "title": "Share Start Trade",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "play",
              "gestures"
            ],
            "goal": "Practice a short trade as a share start, not forced giving away.",
            "steps": [
              {
                "do": "Two toys, one preferred.",
                "say": "Share. Trade!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Trade briefly, return, keep it fair and light.",
                "say": "Share. Trade!",
                "wait": "Open palm without grabbing.",
                "celebrate": "Fair trade cheer.",
                "success": "Any momentary release."
              },
              {
                "do": "Run \"Share Start Trade\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Share. Trade!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Fair trade cheer.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Share Start Trade\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w04-d4-b2",
            "title": "Play Lab: Share Start Trade",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Share Start Trade\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Share Start Trade\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Share Start Trade\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Share. Trade!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Fair trade cheer.",
                "success": "Any momentary release."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d4-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d4-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Share Start Trade\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Share. Trade!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d4-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d4-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Share Start Trade\" during a transition (doorway, hallway, couch sit).",
                "say": "Share. Trade!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          }
        ]
      },
      {
        "id": "expanding-w04-d5",
        "dayIndex": 5,
        "title": "Friend Hi Practice",
        "durationMin": 60,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "goal": "Hi friend to a peer, sibling, or stuffed friend. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Playdate or stuffed stand-in.",
            "say": "Hi friend!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Hi friend plus wave, then play beside.",
            "say": "Hi friend!",
            "wait": "For wave or look.",
            "celebrate": "Soft social cheer.",
            "success": "Greeting attempt."
          },
          {
            "do": "Run \"Friend Hi Practice\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Hi friend!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Soft social cheer.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Friend Hi Practice\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w04-d5-b1",
            "title": "Friend Hi Practice",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "play",
              "gestures"
            ],
            "goal": "Hi friend to a peer, sibling, or stuffed friend.",
            "steps": [
              {
                "do": "Playdate or stuffed stand-in.",
                "say": "Hi friend!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Hi friend plus wave, then play beside.",
                "say": "Hi friend!",
                "wait": "For wave or look.",
                "celebrate": "Soft social cheer.",
                "success": "Greeting attempt."
              },
              {
                "do": "Run \"Friend Hi Practice\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Hi friend!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Soft social cheer.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Friend Hi Practice\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w04-d5-b2",
            "title": "Play Lab: Friend Hi Practice",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Friend Hi Practice\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Friend Hi Practice\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Friend Hi Practice\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Hi friend!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Soft social cheer.",
                "success": "Greeting attempt."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d5-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d5-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Friend Hi Practice\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Hi friend!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d5-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d5-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Friend Hi Practice\" during a transition (doorway, hallway, couch sit).",
                "say": "Hi friend!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          }
        ]
      },
      {
        "id": "expanding-w04-d6",
        "dayIndex": 6,
        "title": "Wait Your Turn Soft",
        "durationMin": 60,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "goal": "Short wait with my turn your turn language on a fun toy. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "One highly fun toy timer 10 seconds.",
            "say": "My turn. Your turn.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "My turn briefly, your turn, keep waits tiny.",
            "say": "My turn. Your turn.",
            "wait": "Only a few seconds.",
            "celebrate": "His turn jackpot.",
            "success": "Surviving a tiny wait with support."
          },
          {
            "do": "Run \"Wait Your Turn Soft\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "My turn. Your turn.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "His turn jackpot.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Wait Your Turn Soft\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w04-d6-b1",
            "title": "Wait Your Turn Soft",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "play",
              "gestures"
            ],
            "goal": "Short wait with my turn your turn language on a fun toy.",
            "steps": [
              {
                "do": "One highly fun toy timer 10 seconds.",
                "say": "My turn. Your turn.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "My turn briefly, your turn, keep waits tiny.",
                "say": "My turn. Your turn.",
                "wait": "Only a few seconds.",
                "celebrate": "His turn jackpot.",
                "success": "Surviving a tiny wait with support."
              },
              {
                "do": "Run \"Wait Your Turn Soft\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "My turn. Your turn.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "His turn jackpot.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Wait Your Turn Soft\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w04-d6-b2",
            "title": "Play Lab: Wait Your Turn Soft",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Wait Your Turn Soft\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Wait Your Turn Soft\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Wait Your Turn Soft\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "My turn. Your turn.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "His turn jackpot.",
                "success": "Surviving a tiny wait with support."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d6-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d6-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Wait Your Turn Soft\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "My turn. Your turn.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d6-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d6-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Wait Your Turn Soft\" during a transition (doorway, hallway, couch sit).",
                "say": "My turn. Your turn.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          }
        ]
      },
      {
        "id": "expanding-w04-d7",
        "dayIndex": 7,
        "title": "Feelings Story End",
        "durationMin": 60,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "goal": "Read or act a tiny story that ends happy. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Book or teddy plot.",
            "say": "Sad. Help. Happy.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Sad moment, help, happy end.",
            "say": "Sad. Help. Happy.",
            "wait": "Between beats.",
            "celebrate": "Happy ending dance.",
            "success": "Attending through the arc."
          },
          {
            "do": "Run \"Feelings Story End\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Sad. Help. Happy.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Happy ending dance.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Feelings Story End\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w04-d7-b1",
            "title": "Feelings Story End",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "play",
              "gestures"
            ],
            "goal": "Read or act a tiny story that ends happy.",
            "steps": [
              {
                "do": "Book or teddy plot.",
                "say": "Sad. Help. Happy.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Sad moment, help, happy end.",
                "say": "Sad. Help. Happy.",
                "wait": "Between beats.",
                "celebrate": "Happy ending dance.",
                "success": "Attending through the arc."
              },
              {
                "do": "Run \"Feelings Story End\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Sad. Help. Happy.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Happy ending dance.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Feelings Story End\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w04-d7-b2",
            "title": "Play Lab: Feelings Story End",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Feelings Story End\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Feelings Story End\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Feelings Story End\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Sad. Help. Happy.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Happy ending dance.",
                "success": "Attending through the arc."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d7-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d7-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Feelings Story End\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Sad. Help. Happy.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          },
          {
            "id": "expanding-w04-d7-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "play"
            ]
          },
          {
            "id": "expanding-w04-d7-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Feelings Story End\" during a transition (doorway, hallway, couch sit).",
                "say": "Sad. Help. Happy.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "play",
              "gestures"
            ]
          }
        ]
      }
    ],
    "projects": [
      {
        "id": "expanding-w04-p1",
        "title": "Feelings Faces Cards",
        "durationMin": 12,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "materials": [
          "Happy and sad face cards",
          "Mirror"
        ],
        "why": "Cards make feeling words concrete and quick to practice.",
        "steps": [
          {
            "do": "Two cards, mirror nearby.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Match card to your face, his try, teddy try.",
            "say": "Happy. Sad.",
            "wait": "For matching look or face try.",
            "celebrate": "Always return to happy card.",
            "success": "Matching one face with help."
          },
          {
            "do": "Hide a card for where is happy hunt.",
            "say": "Happy. Sad.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Always return to happy card.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Cards in a feelings envelope.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w04-p2",
        "title": "Friendship Picnic",
        "durationMin": 14,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "materials": [
          "Blanket",
          "Two plates",
          "Snack",
          "Stuffed friend"
        ],
        "why": "Picnic roles practice sharing language kindly.",
        "steps": [
          {
            "do": "Picnic for child and stuffed friend.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Serve friend, serve child, more, all done, bye friend.",
            "say": "For bear. For you. More? All done.",
            "wait": "On offers.",
            "celebrate": "Picnic photos optional.",
            "success": "Giving one piece to bear with help okay."
          },
          {
            "do": "Choice of snack for bear.",
            "say": "For bear. For you. More? All done.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Picnic photos optional.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Pack picnic with put in.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w04-p3",
        "title": "Repair Kit Basket",
        "durationMin": 16,
        "skills": [
          "words",
          "play",
          "gestures"
        ],
        "materials": [
          "Tissue",
          "Bandage",
          "Teddy",
          "Soft cloth"
        ],
        "why": "A repair kit rehearses sorry and all better without shame.",
        "steps": [
          {
            "do": "Basket kit.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Teddy bump, sorry, bandage, all better, hug.",
            "say": "Sorry. All better. Hug.",
            "wait": "On tool handoffs.",
            "celebrate": "Teddy healed party.",
            "success": "Using one repair tool."
          },
          {
            "do": "Practice on a doll next.",
            "say": "Sorry. All better. Hug.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Teddy healed party.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Kit ready on a shelf for real small bumps later.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      }
    ]
  },
  {
    "id": "expanding-w05",
    "track": "expanding",
    "weekNumber": 5,
    "title": "Plan And Remember",
    "theme": "Sequencing Talk",
    "ageBand": "36-48",
    "summary": "First, next, and last language in real routines and play plans. Short plans build memory and longer talk.",
    "days": [
      {
        "id": "expanding-w05-d1",
        "dayIndex": 1,
        "title": "First Next Shoes",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "First socks, next shoes while dressing. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Dressing with time buffer.",
            "say": "First socks. Next shoes.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Narrate first next as you go, invite help.",
            "say": "First socks. Next shoes.",
            "wait": "Between steps.",
            "celebrate": "Door ready cheer.",
            "success": "Helping one step."
          },
          {
            "do": "Run \"First Next Shoes\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "First socks. Next shoes.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Door ready cheer.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"First Next Shoes\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w05-d1-b1",
            "title": "First Next Shoes",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "First socks, next shoes while dressing.",
            "steps": [
              {
                "do": "Dressing with time buffer.",
                "say": "First socks. Next shoes.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Narrate first next as you go, invite help.",
                "say": "First socks. Next shoes.",
                "wait": "Between steps.",
                "celebrate": "Door ready cheer.",
                "success": "Helping one step."
              },
              {
                "do": "Run \"First Next Shoes\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "First socks. Next shoes.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Door ready cheer.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"First Next Shoes\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w05-d1-b2",
            "title": "Play Lab: First Next Shoes",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"First Next Shoes\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"First Next Shoes\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"First Next Shoes\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "First socks. Next shoes.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Door ready cheer.",
                "success": "Helping one step."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d1-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d1-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"First Next Shoes\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "First socks. Next shoes.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d1-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d1-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"First Next Shoes\" during a transition (doorway, hallway, couch sit).",
                "say": "First socks. Next shoes.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w05-d2",
        "dayIndex": 2,
        "title": "First Next Snack",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "First wash, next snack. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Sink then table.",
            "say": "First wash. Next snack.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Say plan, do it, celebrate.",
            "say": "First wash. Next snack.",
            "wait": "At sink briefly.",
            "celebrate": "Snack start.",
            "success": "Moving through both steps."
          },
          {
            "do": "Run \"First Next Snack\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "First wash. Next snack.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Snack start.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"First Next Snack\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w05-d2-b1",
            "title": "First Next Snack",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "First wash, next snack.",
            "steps": [
              {
                "do": "Sink then table.",
                "say": "First wash. Next snack.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Say plan, do it, celebrate.",
                "say": "First wash. Next snack.",
                "wait": "At sink briefly.",
                "celebrate": "Snack start.",
                "success": "Moving through both steps."
              },
              {
                "do": "Run \"First Next Snack\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "First wash. Next snack.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Snack start.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"First Next Snack\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w05-d2-b2",
            "title": "Play Lab: First Next Snack",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"First Next Snack\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"First Next Snack\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"First Next Snack\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "First wash. Next snack.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Snack start.",
                "success": "Moving through both steps."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d2-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d2-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"First Next Snack\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "First wash. Next snack.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d2-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d2-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"First Next Snack\" during a transition (doorway, hallway, couch sit).",
                "say": "First wash. Next snack.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w05-d3",
        "dayIndex": 3,
        "title": "Plan A Play Path",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "First blocks, next cars, said before starting. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Two play zones.",
            "say": "First blocks. Next cars.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Say plan, point, follow through with him.",
            "say": "First blocks. Next cars.",
            "wait": "After plan for his start move.",
            "celebrate": "Zone transition parade.",
            "success": "Joining first zone."
          },
          {
            "do": "Run \"Plan A Play Path\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "First blocks. Next cars.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Zone transition parade.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Plan A Play Path\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w05-d3-b1",
            "title": "Plan A Play Path",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "First blocks, next cars, said before starting.",
            "steps": [
              {
                "do": "Two play zones.",
                "say": "First blocks. Next cars.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Say plan, point, follow through with him.",
                "say": "First blocks. Next cars.",
                "wait": "After plan for his start move.",
                "celebrate": "Zone transition parade.",
                "success": "Joining first zone."
              },
              {
                "do": "Run \"Plan A Play Path\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "First blocks. Next cars.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Zone transition parade.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Plan A Play Path\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w05-d3-b2",
            "title": "Play Lab: Plan A Play Path",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Plan A Play Path\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Plan A Play Path\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Plan A Play Path\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "First blocks. Next cars.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Zone transition parade.",
                "success": "Joining first zone."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d3-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d3-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Plan A Play Path\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "First blocks. Next cars.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d3-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d3-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Plan A Play Path\" during a transition (doorway, hallway, couch sit).",
                "say": "First blocks. Next cars.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w05-d4",
        "dayIndex": 4,
        "title": "Last Means Clean",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Add last clean up to a two-step plan. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Short play then bin.",
            "say": "First play. Last clean up.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "First play, last clean up, then jackpot song.",
            "say": "First play. Last clean up.",
            "wait": "At clean up with help.",
            "celebrate": "Song after clean.",
            "success": "Putting one toy away."
          },
          {
            "do": "Run \"Last Means Clean\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "First play. Last clean up.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Song after clean.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Last Means Clean\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w05-d4-b1",
            "title": "Last Means Clean",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Add last clean up to a two-step plan.",
            "steps": [
              {
                "do": "Short play then bin.",
                "say": "First play. Last clean up.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "First play, last clean up, then jackpot song.",
                "say": "First play. Last clean up.",
                "wait": "At clean up with help.",
                "celebrate": "Song after clean.",
                "success": "Putting one toy away."
              },
              {
                "do": "Run \"Last Means Clean\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "First play. Last clean up.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Song after clean.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Last Means Clean\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w05-d4-b2",
            "title": "Play Lab: Last Means Clean",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Last Means Clean\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Last Means Clean\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Last Means Clean\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "First play. Last clean up.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Song after clean.",
                "success": "Putting one toy away."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d4-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d4-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Last Means Clean\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "First play. Last clean up.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d4-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d4-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Last Means Clean\" during a transition (doorway, hallway, couch sit).",
                "say": "First play. Last clean up.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w05-d5",
        "dayIndex": 5,
        "title": "Recall One Thing",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "After play, recall one thing you did together. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Couch sit after a game.",
            "say": "We played cars!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "We played cars! Show photo or toy as cue.",
            "say": "We played cars!",
            "wait": "For any sound or show.",
            "celebrate": "Memory high five.",
            "success": "Attending to the recall."
          },
          {
            "do": "Run \"Recall One Thing\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "We played cars!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Memory high five.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Recall One Thing\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w05-d5-b1",
            "title": "Recall One Thing",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "After play, recall one thing you did together.",
            "steps": [
              {
                "do": "Couch sit after a game.",
                "say": "We played cars!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "We played cars! Show photo or toy as cue.",
                "say": "We played cars!",
                "wait": "For any sound or show.",
                "celebrate": "Memory high five.",
                "success": "Attending to the recall."
              },
              {
                "do": "Run \"Recall One Thing\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "We played cars!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Memory high five.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Recall One Thing\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w05-d5-b2",
            "title": "Play Lab: Recall One Thing",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Recall One Thing\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Recall One Thing\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Recall One Thing\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "We played cars!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Memory high five.",
                "success": "Attending to the recall."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d5-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d5-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Recall One Thing\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "We played cars!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d5-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d5-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Recall One Thing\" during a transition (doorway, hallway, couch sit).",
                "say": "We played cars!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w05-d6",
        "dayIndex": 6,
        "title": "Tomorrow Soft Preview",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Preview one simple next-day plan in concrete words. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Bedtime calm.",
            "say": "Tomorrow park.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Tomorrow park or tomorrow grandma with a photo.",
            "say": "Tomorrow park.",
            "wait": "Quiet after preview.",
            "celebrate": "Soft smile, not hype late at night.",
            "success": "Calm listening."
          },
          {
            "do": "Run \"Tomorrow Soft Preview\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Tomorrow park.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Soft smile, not hype late at night.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Tomorrow Soft Preview\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w05-d6-b1",
            "title": "Tomorrow Soft Preview",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Preview one simple next-day plan in concrete words.",
            "steps": [
              {
                "do": "Bedtime calm.",
                "say": "Tomorrow park.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Tomorrow park or tomorrow grandma with a photo.",
                "say": "Tomorrow park.",
                "wait": "Quiet after preview.",
                "celebrate": "Soft smile, not hype late at night.",
                "success": "Calm listening."
              },
              {
                "do": "Run \"Tomorrow Soft Preview\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Tomorrow park.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Soft smile, not hype late at night.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Tomorrow Soft Preview\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w05-d6-b2",
            "title": "Play Lab: Tomorrow Soft Preview",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Tomorrow Soft Preview\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Tomorrow Soft Preview\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Tomorrow Soft Preview\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Tomorrow park.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Soft smile, not hype late at night.",
                "success": "Calm listening."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d6-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d6-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Tomorrow Soft Preview\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Tomorrow park.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d6-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d6-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Tomorrow Soft Preview\" during a transition (doorway, hallway, couch sit).",
                "say": "Tomorrow park.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      },
      {
        "id": "expanding-w05-d7",
        "dayIndex": 7,
        "title": "First Next Last Story",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "goal": "Three-card story with first next last words. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Three picture cards.",
            "say": "First... next... last!",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Point through order while telling.",
            "say": "First... next... last!",
            "wait": "At each card.",
            "celebrate": "Story clap.",
            "success": "Pointing with you through the order."
          },
          {
            "do": "Run \"First Next Last Story\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "First... next... last!",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Story clap.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"First Next Last Story\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w05-d7-b1",
            "title": "First Next Last Story",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play"
            ],
            "goal": "Three-card story with first next last words.",
            "steps": [
              {
                "do": "Three picture cards.",
                "say": "First... next... last!",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Point through order while telling.",
                "say": "First... next... last!",
                "wait": "At each card.",
                "celebrate": "Story clap.",
                "success": "Pointing with you through the order."
              },
              {
                "do": "Run \"First Next Last Story\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "First... next... last!",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Story clap.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"First Next Last Story\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w05-d7-b2",
            "title": "Play Lab: First Next Last Story",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"First Next Last Story\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"First Next Last Story\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"First Next Last Story\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "First... next... last!",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Story clap.",
                "success": "Pointing with you through the order."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d7-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d7-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"First Next Last Story\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "First... next... last!",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          },
          {
            "id": "expanding-w05-d7-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w05-d7-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"First Next Last Story\" during a transition (doorway, hallway, couch sit).",
                "say": "First... next... last!",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play"
            ]
          }
        ]
      }
    ],
    "projects": [
      {
        "id": "expanding-w05-p1",
        "title": "Morning Plan Strip",
        "durationMin": 12,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Paper strip",
          "3 simple icons",
          "Tape"
        ],
        "why": "A visual plan makes first next last useful every day.",
        "steps": [
          {
            "do": "Icons: toilet or diaper, clothes, breakfast.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Point through strip while doing the morning.",
            "say": "First diaper. Next shirt. Last eat.",
            "wait": "Between icons.",
            "celebrate": "Strip complete sticker.",
            "success": "Using the strip once."
          },
          {
            "do": "He pulls off each icon when done.",
            "say": "First diaper. Next shirt. Last eat.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Strip complete sticker.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Strip stays at his height.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w05-p2",
        "title": "Park Plan Map",
        "durationMin": 14,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Scribble map",
          "2 stop stickers"
        ],
        "why": "Planning play before leaving supports sequencing talk.",
        "steps": [
          {
            "do": "Map with swing and slide.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Choose first stop, do it, then next.",
            "say": "First swing. Next slide.",
            "wait": "For choice.",
            "celebrate": "Map checkmarks.",
            "success": "Following one planned stop."
          },
          {
            "do": "Add last snack on map.",
            "say": "First swing. Next slide.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Map checkmarks.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Map on fridge memories.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w05-p3",
        "title": "Photo Day Recap",
        "durationMin": 16,
        "skills": [
          "words",
          "listening",
          "play"
        ],
        "materials": [
          "Phone with 3 photos from the day"
        ],
        "why": "Recap builds memory language without drilling.",
        "steps": [
          {
            "do": "Three candid photos.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Swipe, narrate we did, wait for his sounds or points.",
            "say": "We played bubbles. We ate banana.",
            "wait": "On each photo.",
            "celebrate": "Favorite photo encore.",
            "success": "Attending to two photos."
          },
          {
            "do": "He picks favorite by point.",
            "say": "We played bubbles. We ate banana.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Favorite photo encore.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Send one photo to a family member together.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      }
    ]
  },
  {
    "id": "expanding-w06",
    "track": "expanding",
    "weekNumber": 6,
    "title": "Expanding Showcase",
    "theme": "Expanding Review",
    "ageBand": "36-48",
    "summary": "Bring together stories, categories, pretend plots, feelings, and plans. Keep conversation warm, curious, and playful.",
    "days": [
      {
        "id": "expanding-w06-d1",
        "dayIndex": 1,
        "title": "Story Plus Props",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "goal": "Favorite story with two props and one retell pass. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Book and props bin.",
            "say": "Story words you already use.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Read light, act, retell short.",
            "say": "Story words you already use.",
            "wait": "On prop turns.",
            "celebrate": "Curtain call.",
            "success": "Prop use in retell."
          },
          {
            "do": "Run \"Story Plus Props\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Story words you already use.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Curtain call.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Story Plus Props\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w06-d1-b1",
            "title": "Story Plus Props",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ],
            "goal": "Favorite story with two props and one retell pass.",
            "steps": [
              {
                "do": "Book and props bin.",
                "say": "Story words you already use.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Read light, act, retell short.",
                "say": "Story words you already use.",
                "wait": "On prop turns.",
                "celebrate": "Curtain call.",
                "success": "Prop use in retell."
              },
              {
                "do": "Run \"Story Plus Props\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Story words you already use.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Curtain call.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Story Plus Props\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w06-d1-b2",
            "title": "Play Lab: Story Plus Props",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Story Plus Props\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Story Plus Props\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Story Plus Props\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Story words you already use.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Curtain call.",
                "success": "Prop use in retell."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d1-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d1-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Story Plus Props\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Story words you already use.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d1-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d1-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Story Plus Props\" during a transition (doorway, hallway, couch sit).",
                "say": "Story words you already use.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          }
        ]
      },
      {
        "id": "expanding-w06-d2",
        "dayIndex": 2,
        "title": "Sort And Tell",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "goal": "Sort a mixed set, then say one sentence about a group. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Animals vs cars.",
            "say": "Cars go vroom. Animals sleep.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Sort together, then Cars go vroom as a group comment.",
            "say": "Cars go vroom. Animals sleep.",
            "wait": "After sort.",
            "celebrate": "Group sounds.",
            "success": "Sorting with help plus listening to the comment."
          },
          {
            "do": "Run \"Sort And Tell\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Cars go vroom. Animals sleep.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Group sounds.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Sort And Tell\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w06-d2-b1",
            "title": "Sort And Tell",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ],
            "goal": "Sort a mixed set, then say one sentence about a group.",
            "steps": [
              {
                "do": "Animals vs cars.",
                "say": "Cars go vroom. Animals sleep.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Sort together, then Cars go vroom as a group comment.",
                "say": "Cars go vroom. Animals sleep.",
                "wait": "After sort.",
                "celebrate": "Group sounds.",
                "success": "Sorting with help plus listening to the comment."
              },
              {
                "do": "Run \"Sort And Tell\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Cars go vroom. Animals sleep.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Group sounds.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Sort And Tell\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w06-d2-b2",
            "title": "Play Lab: Sort And Tell",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Sort And Tell\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Sort And Tell\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Sort And Tell\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Cars go vroom. Animals sleep.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Group sounds.",
                "success": "Sorting with help plus listening to the comment."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d2-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d2-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Sort And Tell\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Cars go vroom. Animals sleep.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d2-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d2-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Sort And Tell\" during a transition (doorway, hallway, couch sit).",
                "say": "Cars go vroom. Animals sleep.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          }
        ]
      },
      {
        "id": "expanding-w06-d3",
        "dayIndex": 3,
        "title": "Plot Of Choice",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "goal": "He chooses doctor or store plot and you follow. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Two prop sets.",
            "say": "Doctor or store?",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Choice, then follow his lead with rich short phrases.",
            "say": "Doctor or store?",
            "wait": "For choice and initiations.",
            "celebrate": "His plot is the star.",
            "success": "Choosing and playing one plot."
          },
          {
            "do": "Run \"Plot Of Choice\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Doctor or store?",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "His plot is the star.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Plot Of Choice\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w06-d3-b1",
            "title": "Plot Of Choice",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ],
            "goal": "He chooses doctor or store plot and you follow.",
            "steps": [
              {
                "do": "Two prop sets.",
                "say": "Doctor or store?",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Choice, then follow his lead with rich short phrases.",
                "say": "Doctor or store?",
                "wait": "For choice and initiations.",
                "celebrate": "His plot is the star.",
                "success": "Choosing and playing one plot."
              },
              {
                "do": "Run \"Plot Of Choice\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Doctor or store?",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "His plot is the star.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Plot Of Choice\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w06-d3-b2",
            "title": "Play Lab: Plot Of Choice",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Plot Of Choice\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Plot Of Choice\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Plot Of Choice\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Doctor or store?",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "His plot is the star.",
                "success": "Choosing and playing one plot."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d3-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d3-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Plot Of Choice\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Doctor or store?",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d3-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d3-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Plot Of Choice\" during a transition (doorway, hallway, couch sit).",
                "say": "Doctor or store?",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          }
        ]
      },
      {
        "id": "expanding-w06-d4",
        "dayIndex": 4,
        "title": "Feelings Repair Mini",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "goal": "Teddy sad to happy with sorry and hug language. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Repair kit.",
            "say": "Sad. Sorry. Hug. Happy.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Full soft arc once.",
            "say": "Sad. Sorry. Hug. Happy.",
            "wait": "Between beats.",
            "celebrate": "Happy ending.",
            "success": "Helping one beat."
          },
          {
            "do": "Run \"Feelings Repair Mini\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Sad. Sorry. Hug. Happy.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Happy ending.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Feelings Repair Mini\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w06-d4-b1",
            "title": "Feelings Repair Mini",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ],
            "goal": "Teddy sad to happy with sorry and hug language.",
            "steps": [
              {
                "do": "Repair kit.",
                "say": "Sad. Sorry. Hug. Happy.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Full soft arc once.",
                "say": "Sad. Sorry. Hug. Happy.",
                "wait": "Between beats.",
                "celebrate": "Happy ending.",
                "success": "Helping one beat."
              },
              {
                "do": "Run \"Feelings Repair Mini\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Sad. Sorry. Hug. Happy.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Happy ending.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Feelings Repair Mini\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w06-d4-b2",
            "title": "Play Lab: Feelings Repair Mini",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Feelings Repair Mini\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Feelings Repair Mini\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Feelings Repair Mini\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Sad. Sorry. Hug. Happy.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Happy ending.",
                "success": "Helping one beat."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d4-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d4-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Feelings Repair Mini\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Sad. Sorry. Hug. Happy.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d4-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d4-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Feelings Repair Mini\" during a transition (doorway, hallway, couch sit).",
                "say": "Sad. Sorry. Hug. Happy.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          }
        ]
      },
      {
        "id": "expanding-w06-d5",
        "dayIndex": 5,
        "title": "Plan And Do Outing",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "goal": "First next plan for a tiny outing or indoor adventure. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Two-step plan visual.",
            "say": "First shoes. Next outside.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Say plan, do plan, recall one step after.",
            "say": "First shoes. Next outside.",
            "wait": "Between steps.",
            "celebrate": "Adventure start.",
            "success": "Completing the tiny plan."
          },
          {
            "do": "Run \"Plan And Do Outing\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "First shoes. Next outside.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Adventure start.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Plan And Do Outing\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w06-d5-b1",
            "title": "Plan And Do Outing",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ],
            "goal": "First next plan for a tiny outing or indoor adventure.",
            "steps": [
              {
                "do": "Two-step plan visual.",
                "say": "First shoes. Next outside.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Say plan, do plan, recall one step after.",
                "say": "First shoes. Next outside.",
                "wait": "Between steps.",
                "celebrate": "Adventure start.",
                "success": "Completing the tiny plan."
              },
              {
                "do": "Run \"Plan And Do Outing\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "First shoes. Next outside.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Adventure start.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Plan And Do Outing\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w06-d5-b2",
            "title": "Play Lab: Plan And Do Outing",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Plan And Do Outing\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Plan And Do Outing\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Plan And Do Outing\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "First shoes. Next outside.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Adventure start.",
                "success": "Completing the tiny plan."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d5-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d5-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Plan And Do Outing\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "First shoes. Next outside.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d5-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d5-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Plan And Do Outing\" during a transition (doorway, hallway, couch sit).",
                "say": "First shoes. Next outside.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          }
        ]
      },
      {
        "id": "expanding-w06-d6",
        "dayIndex": 6,
        "title": "Question Soft Set",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "goal": "Use what and where once each with modeled answers. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Bag and hide toy.",
            "say": "What is it? Where toy?",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "What is it reveal, where is toy search.",
            "say": "What is it? Where toy?",
            "wait": "Before answers or finds.",
            "celebrate": "Discovery joy.",
            "success": "Joining both mini games."
          },
          {
            "do": "Run \"Question Soft Set\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "What is it? Where toy?",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Discovery joy.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Question Soft Set\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w06-d6-b1",
            "title": "Question Soft Set",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ],
            "goal": "Use what and where once each with modeled answers.",
            "steps": [
              {
                "do": "Bag and hide toy.",
                "say": "What is it? Where toy?",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "What is it reveal, where is toy search.",
                "say": "What is it? Where toy?",
                "wait": "Before answers or finds.",
                "celebrate": "Discovery joy.",
                "success": "Joining both mini games."
              },
              {
                "do": "Run \"Question Soft Set\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "What is it? Where toy?",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Discovery joy.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Question Soft Set\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w06-d6-b2",
            "title": "Play Lab: Question Soft Set",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Question Soft Set\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Question Soft Set\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Question Soft Set\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "What is it? Where toy?",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Discovery joy.",
                "success": "Joining both mini games."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d6-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d6-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Question Soft Set\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "What is it? Where toy?",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d6-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d6-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Question Soft Set\" during a transition (doorway, hallway, couch sit).",
                "say": "What is it? Where toy?",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          }
        ]
      },
      {
        "id": "expanding-w06-d7",
        "dayIndex": 7,
        "title": "Family Conversation Picnic",
        "durationMin": 60,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "goal": "Picnic with a relative practicing warm back-and-forth. Plan about 60 minutes across the day in short blocks (not one long sit).",
        "steps": [
          {
            "do": "Supportive adult, simple snack picnic.",
            "say": "Natural picnic phrases.",
            "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
            "celebrate": "Smile the moment he notices you or the toy.",
            "success": "Joining with eyes or body is enough to start."
          },
          {
            "do": "Choices, more, story about one photo, all done.",
            "say": "Natural picnic phrases.",
            "wait": "Real conversation pauses.",
            "celebrate": "Family enjoyment over performance.",
            "success": "A few happy exchanges."
          },
          {
            "do": "Run \"Family Conversation Picnic\" again in a tiny round. Same move, same pause, same payoff.",
            "say": "Natural picnic phrases.",
            "wait": "On later rounds, wait a little longer before you help.",
            "celebrate": "Family enjoyment over performance.",
            "success": "Stop while he is still interested."
          },
          {
            "do": "Close \"Family Conversation Picnic\" with a familiar clap or cuddle. Note one tiny win from today.",
            "say": "All done!",
            "wait": "Give one last quiet pause in case he initiates.",
            "celebrate": "End warm and light, even if the try was tiny.",
            "success": "You practiced. That is the win."
          }
        ],
        "blocks": [
          {
            "id": "expanding-w06-d7-b1",
            "title": "Family Conversation Picnic",
            "when": "Morning Focus",
            "durationMin": 12,
            "kind": "focus",
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ],
            "goal": "Picnic with a relative practicing warm back-and-forth.",
            "steps": [
              {
                "do": "Supportive adult, simple snack picnic.",
                "say": "Natural picnic phrases.",
                "wait": "Pause 5 to 10 seconds. Soft face, ready body.",
                "celebrate": "Smile the moment he notices you or the toy.",
                "success": "Joining with eyes or body is enough to start."
              },
              {
                "do": "Choices, more, story about one photo, all done.",
                "say": "Natural picnic phrases.",
                "wait": "Real conversation pauses.",
                "celebrate": "Family enjoyment over performance.",
                "success": "A few happy exchanges."
              },
              {
                "do": "Run \"Family Conversation Picnic\" again in a tiny round. Same move, same pause, same payoff.",
                "say": "Natural picnic phrases.",
                "wait": "On later rounds, wait a little longer before you help.",
                "celebrate": "Family enjoyment over performance.",
                "success": "Stop while he is still interested."
              },
              {
                "do": "Close \"Family Conversation Picnic\" with a familiar clap or cuddle. Note one tiny win from today.",
                "say": "All done!",
                "wait": "Give one last quiet pause in case he initiates.",
                "celebrate": "End warm and light, even if the try was tiny.",
                "success": "You practiced. That is the win."
              }
            ]
          },
          {
            "id": "expanding-w06-d7-b2",
            "title": "Play Lab: Family Conversation Picnic",
            "when": "Late Morning Play",
            "durationMin": 15,
            "kind": "play",
            "goal": "Stretch \"Family Conversation Picnic\" into longer playful turns with toys or movement.",
            "steps": [
              {
                "do": "Clear a small play space. Bring 2 to 3 motivating toys that fit \"Family Conversation Picnic\". Sit face to face.",
                "say": "Lets play!",
                "wait": "Let him notice the toys for a few seconds before you start.",
                "celebrate": "Warm smile when he looks or reaches.",
                "success": "Interest is enough to begin."
              },
              {
                "do": "Model the skill from \"Family Conversation Picnic\" inside play. Do one clear turn, then freeze and wait for him.",
                "say": "Natural picnic phrases.",
                "wait": "Pause 5 to 10 seconds. Count slowly in your head.",
                "celebrate": "Family enjoyment over performance.",
                "success": "A few happy exchanges."
              },
              {
                "do": "Add a fun twist: hide a toy, pause a song, or hold something slightly away so he must communicate to continue.",
                "say": "More? Help?",
                "wait": "Wait with an expectant look before helping.",
                "celebrate": "Give the payoff instantly when he tries.",
                "success": "A lean, reach, clap, or sound is a win."
              },
              {
                "do": "Do 2 more short rounds, then clean up together while still happy.",
                "say": "All done!",
                "wait": "One last pause in case he initiates.",
                "celebrate": "End with a cuddle or familiar clap game.",
                "success": "Stop while he still wants more."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d7-b3",
            "title": "Snack Request Practice",
            "when": "Snack or Meal",
            "durationMin": 10,
            "kind": "routine",
            "goal": "Use food motivation to practice requesting, waiting, and celebrating tries.",
            "steps": [
              {
                "do": "Offer a favorite snack in small pieces. Keep the container near you, not freely available.",
                "say": "Want more?",
                "wait": "Hold still 5 to 10 seconds after showing the snack.",
                "celebrate": "Happy voice as soon as he looks, reaches, or leans.",
                "success": "Eye contact, reach, or open mouth toward snack counts."
              },
              {
                "do": "Model the word once (more, please, or the snack name), then wait for any try before giving.",
                "say": "More!",
                "wait": "Expectant face. Do not rush to fill the silence.",
                "celebrate": "Give the piece immediately and smile.",
                "success": "Approximation is enough. Never withhold to the point of upset."
              },
              {
                "do": "Repeat for several bites. Mix in a choice between two snacks if he is ready.",
                "say": "Apple or cracker?",
                "wait": "Wait for look or reach toward one option.",
                "celebrate": "Name his choice cheerfully as you give it.",
                "success": "Clear preference by look or reach."
              },
              {
                "do": "Finish with an all-done gesture when the snack is over.",
                "say": "All done!",
                "wait": "Pause once, then clean up.",
                "celebrate": "Cheerful wrap-up.",
                "success": "Routine practice without pressure."
              }
            ],
            "skills": [
              "requesting",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d7-b4",
            "title": "Movement Copy Break",
            "when": "Afternoon Energy",
            "durationMin": 10,
            "kind": "play",
            "goal": "Burn energy while practicing imitation and shared attention.",
            "steps": [
              {
                "do": "Stand in a hallway or open room. Start with a clap or stomp he already likes.",
                "say": "Copy me!",
                "wait": "Pause after each move.",
                "celebrate": "Mirror whatever he offers.",
                "success": "Any body attempt counts."
              },
              {
                "do": "Weave in today's idea from \"Family Conversation Picnic\" using big body moves (reach high, point to a window, wave, freeze dance).",
                "say": "Natural picnic phrases.",
                "wait": "5 to 10 seconds of stillness after your model.",
                "celebrate": "Make it silly and joyful.",
                "success": "Shared play is the goal."
              },
              {
                "do": "Take turns: you go, then wait; if he starts, copy him.",
                "say": "Your turn!",
                "wait": "Give him space to lead.",
                "celebrate": "Follow his lead with energy.",
                "success": "Him starting a move is a big win."
              },
              {
                "do": "Cool down with a slow rock, hug, or quiet book point.",
                "say": "All done!",
                "wait": "Soft landing.",
                "celebrate": "Calm praise.",
                "success": "You filled a rich practice block."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          },
          {
            "id": "expanding-w06-d7-b5",
            "title": "Care Routine Talk",
            "when": "Diaper, Dressing, or Bath",
            "durationMin": 8,
            "kind": "routine",
            "goal": "Bake communication practice into a daily care routine.",
            "steps": [
              {
                "do": "Before starting the routine, pause and make eye contact. Show the next item (wipe, shirt, cup).",
                "say": "Lets get ready.",
                "wait": "2 to 5 seconds of shared attention.",
                "celebrate": "Smile when he looks.",
                "success": "A glance toward you or the item counts."
              },
              {
                "do": "Use the same short phrase each time for this routine. Pause for him to fill in a sound or word try.",
                "say": "Shirt on. All done.",
                "wait": "Build in one clear wait mid-routine.",
                "celebrate": "Respond to any participation.",
                "success": "Helping, reaching, or watching with you counts."
              },
              {
                "do": "Offer a tiny choice (which wipe hand, which shirt) and honor his look or reach.",
                "say": "This one?",
                "wait": "Wait for a preference signal.",
                "celebrate": "Give the chosen option right away.",
                "success": "Choice by look or reach."
              },
              {
                "do": "End with wave, high five, or all-done hands.",
                "say": "All done!",
                "wait": "Brief pause.",
                "celebrate": "Warm finish.",
                "success": "Routine felt connected, not rushed."
              }
            ],
            "skills": [
              "listening",
              "words",
              "listening"
            ]
          },
          {
            "id": "expanding-w06-d7-b6",
            "title": "Micro Moments Across The Day",
            "when": "Anytime (spread out)",
            "durationMin": 5,
            "kind": "micro",
            "goal": "Sprinkle 5 quick 1-minute practice sparks so learning keeps going between bigger blocks.",
            "steps": [
              {
                "do": "Micro 1: Replay one tiny piece of \"Family Conversation Picnic\" during a transition (doorway, hallway, couch sit).",
                "say": "Natural picnic phrases.",
                "wait": "One short pause.",
                "celebrate": "Instant cheer.",
                "success": "Even 20 seconds counts."
              },
              {
                "do": "Micro 2: When he wants something, wait 3 to 5 seconds before helping so he can reach, look, or sound.",
                "say": "Tell me.",
                "wait": "Count to 5 silently.",
                "celebrate": "Help immediately after any try.",
                "success": "A communicative try before the help."
              },
              {
                "do": "Micro 3: Point to something interesting (truck, bird, light) and look back at him, then back at it.",
                "say": "Look!",
                "wait": "See if he glances with you.",
                "celebrate": "Excited shared attention.",
                "success": "Shared look is the win."
              },
              {
                "do": "Micro 4: Do a 30-second clap or copy game tied to today's skill (words).",
                "say": "Clap!",
                "wait": "Pause for his turn.",
                "celebrate": "Echo him.",
                "success": "Quick joyful connection."
              },
              {
                "do": "Micro 5: At goodbye or bedtime, practice wave or all-done with a favorite person or stuffed animal.",
                "say": "Bye!",
                "wait": "Gentle wait.",
                "celebrate": "Soft praise.",
                "success": "Day closed with one more communicative moment."
              }
            ],
            "skills": [
              "words",
              "listening",
              "play",
              "jointAttention"
            ]
          }
        ]
      }
    ],
    "projects": [
      {
        "id": "expanding-w06-p1",
        "title": "Showcase Story Box",
        "durationMin": 12,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "materials": [
          "Favorite book",
          "Props",
          "Feelings cards"
        ],
        "why": "One box holds a complete expanding-language play set.",
        "steps": [
          {
            "do": "Pack box together with put in words.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Story, prop retell, feelings card match, done.",
            "say": "Story words plus happy sad.",
            "wait": "On his turns.",
            "celebrate": "Box performance bow.",
            "success": "Two activities from the box."
          },
          {
            "do": "Invite a relative as audience.",
            "say": "Story words plus happy sad.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Box performance bow.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Box on shelf as the showcase kit.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w06-p2",
        "title": "Category Picnic Sort",
        "durationMin": 14,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "materials": [
          "Blanket",
          "Food and toy mix",
          "Two mats"
        ],
        "why": "Combines categories with social picnic language.",
        "steps": [
          {
            "do": "Picnic sort then snack.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Sort food vs toy, then eat, more, all done.",
            "say": "Food. Toy. More. All done.",
            "wait": "During sort and snack.",
            "celebrate": "Picnic complete.",
            "success": "Sort plus one snack request."
          },
          {
            "do": "Serve a stuffed friend too.",
            "say": "Food. Toy. More. All done.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Picnic complete.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Pack with first pack next go home talk.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      },
      {
        "id": "expanding-w06-p3",
        "title": "Week Memory Map",
        "durationMin": 16,
        "skills": [
          "words",
          "listening",
          "play",
          "jointAttention"
        ],
        "materials": [
          "Paper",
          "Stickers",
          "3 day photos or drawings"
        ],
        "why": "Remembering the week builds narrative language for caregivers and kids.",
        "steps": [
          {
            "do": "Map with three memory stops.",
            "say": "This is a playful experiment, not a test.",
            "wait": "Let him notice the materials before you start.",
            "celebrate": "Happy voice when he looks or reaches.",
            "success": "Curiosity counts as the first step."
          },
          {
            "do": "Place stickers while narrating we did first next last.",
            "say": "First park. Next bubbles. Last pizza.",
            "wait": "On each memory.",
            "celebrate": "Map fridge debut.",
            "success": "Three memories placed."
          },
          {
            "do": "He points to favorite memory.",
            "say": "First park. Next bubbles. Last pizza.",
            "wait": "Wait again. Help only after a full pause.",
            "celebrate": "Map fridge debut.",
            "success": "A new try, even messy, is progress."
          },
          {
            "do": "Plan one repeat of the favorite next week.",
            "say": "All done!",
            "wait": "One soft pause, then clean up together.",
            "celebrate": "Big warm ending, tiny pressure.",
            "success": "Engagement plus any communicative try equals success."
          }
        ]
      }
    ]
  }
]
