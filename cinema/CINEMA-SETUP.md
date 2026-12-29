# Hexed Cinema — one-time setup (about 10 minutes)

Hexed Cinema lets a pad's owner play YouTube videos that everyone with Hexed in
that pad watches together, in sync, on a floating screen or mounted on the wall.
It needs two things from you: a free Firebase database (to keep everyone in
sync) and, for searching, one switch in your existing Google Script.

## 1. Make the Firebase database
1. Go to https://console.firebase.google.com and sign in with your Google account.
2. **Create a project** → name it e.g. **hexed-cinema** → you can turn Google
   Analytics **off** → **Create project**.
3. In the left menu: **Build → Realtime Database → Create Database**.
4. Pick a location close to most of your players → **Next** →
   **Start in locked mode** → **Enable**.
5. At the top of the Data tab you'll see the database link, like
   `https://hexed-cinema-default-rtdb.firebaseio.com/`. **Copy it.**

## 2. Set the rules
1. Open the **Rules** tab, delete everything, and paste this:

```json
{
  "rules": {
    "cinema": {
      "rooms": {
        "$room": {
          ".read": true,
          "play": {
            ".write": true,
            ".validate": "!newData.exists() || newData.hasChildren(['v', 'owner', 'playing', 'pos', 'at'])",
            "v": {
              ".validate": "newData.isString() && newData.val().length <= 500 && (newData.val().matches(/^[A-Za-z0-9_-]{11}$/) || newData.val().beginsWith('vm:') || newData.val().beginsWith('ia:') || newData.val().beginsWith('tw:') || newData.val().beginsWith('twv:') || newData.val().beginsWith('url:https://'))"
            },
            "owner": {
              ".validate": "newData.isString() && newData.val().length <= 40"
            },
            "by": {
              ".validate": "newData.isString() && newData.val().length <= 40"
            },
            "who": {
              ".validate": "newData.isString() && newData.val().length <= 40"
            },
            "playing": {
              ".validate": "newData.isBoolean()"
            },
            "pos": {
              ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() < 86400"
            },
            "at": {
              ".validate": "newData.isNumber() && newData.val() <= now + 60000"
            },
            "$other": {
              ".validate": false
            }
          },
          "mount": {
            ".write": true,
            ".validate": "!newData.exists() || newData.hasChildren(['x', 'y', 'w', 'skew', 'owner'])",
            "x": {
              ".validate": "newData.isNumber() && newData.val() > -3000 && newData.val() < 5000"
            },
            "y": {
              ".validate": "newData.isNumber() && newData.val() > -3000 && newData.val() < 5000"
            },
            "w": {
              ".validate": "newData.isNumber() && newData.val() >= 60 && newData.val() <= 3000"
            },
            "skew": {
              ".validate": "newData.isNumber() && newData.val() >= -60 && newData.val() <= 60"
            },
            "owner": {
              ".validate": "newData.isString() && newData.val().length <= 40"
            },
            "$other": {
              ".validate": false
            }
          },
          "queue": {
            "$item": {
              ".write": true,
              ".validate": "!newData.exists() || (!data.exists() && newData.hasChildren(['v', 'title', 'by', 'at']))",
              "v": {
                ".validate": "newData.isString() && newData.val().length <= 500 && (newData.val().matches(/^[A-Za-z0-9_-]{11}$/) || newData.val().beginsWith('vm:') || newData.val().beginsWith('ia:') || newData.val().beginsWith('tw:') || newData.val().beginsWith('twv:') || newData.val().beginsWith('url:https://'))"
              },
              "title": {
                ".validate": "newData.isString() && newData.val().length <= 150"
              },
              "by": {
                ".validate": "newData.isString() && newData.val().length <= 40"
              },
              "at": {
                ".validate": "newData.isNumber() && newData.val() <= now + 60000"
              },
              "$other": {
                ".validate": false
              }
            }
          },
          "shots": {
            "$s": {
              ".write": true,
              ".validate": "!newData.exists() || newData.hasChildren(['by', 'to', 'at'])",
              "by": {
                ".validate": "newData.isString() && newData.val().length <= 40"
              },
              "to": {
                ".validate": "newData.isString() && newData.val().length <= 40"
              },
              "at": {
                ".validate": "newData.isNumber() && newData.val() <= now + 60000"
              },
              "$other": {
                ".validate": false
              }
            }
          },
          "bong": {
            ".write": true,
            ".validate": "!newData.exists() || newData.hasChildren(['x', 'y', 'held', 'owner', 'at'])",
            "x": {
              ".validate": "newData.isNumber() && newData.val() >= -500 && newData.val() <= 2500"
            },
            "y": {
              ".validate": "newData.isNumber() && newData.val() >= -500 && newData.val() <= 2500"
            },
            "held": {
              ".validate": "newData.isString() && newData.val().length <= 40"
            },
            "owner": {
              ".validate": "newData.isString() && newData.val().length <= 40"
            },
            "at": {
              ".validate": "newData.isNumber() && newData.val() <= now + 60000"
            },
            "$other": {
              ".validate": false
            }
          },
          "bongs": {
            "$b": {
              ".write": true,
              ".validate": "!newData.exists() || newData.hasChildren(['x', 'y', 'c', 'at'])",
              "x": {
                ".validate": "newData.isNumber() && newData.val() >= -500 && newData.val() <= 2500"
              },
              "y": {
                ".validate": "newData.isNumber() && newData.val() >= -500 && newData.val() <= 2500"
              },
              "c": {
                ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 3"
              },
              "at": {
                ".validate": "newData.isNumber() && newData.val() <= now + 60000"
              },
              "$other": {
                ".validate": false
              }
            }
          },
          "puffs": {
            "$p": {
              ".write": true,
              ".validate": "!newData.exists() || newData.hasChildren(['by', 'at'])",
              "by": {
                ".validate": "newData.isString() && newData.val().length <= 40"
              },
              "at": {
                ".validate": "newData.isNumber() && newData.val() <= now + 60000"
              },
              "$other": {
                ".validate": false
              }
            }
          },
          "cfg": {
            ".write": true,
            ".validate": "!newData.exists() || newData.hasChildren(['guests', 'owner'])",
            "guests": {
              ".validate": "newData.isBoolean()"
            },
            "owner": {
              ".validate": "newData.isString() && newData.val().length <= 40"
            },
            "top": {
              ".validate": "newData.isBoolean()"
            },
            "$other": {
              ".validate": false
            }
          },
          "game": {
            "info": {
              ".write": true,
              ".validate": "!newData.exists() || newData.hasChildren(['id', 'mode', 'state', 'host', 'at'])",
              "id": {
                ".validate": "newData.isString() && newData.val().length <= 20"
              },
              "mode": {
                ".validate": "newData.val() == 'ffa' || newData.val() == 'teams' || newData.val() == 'infected'"
              },
              "state": {
                ".validate": "newData.val() == 'lobby' || newData.val() == 'on' || newData.val() == 'over'"
              },
              "host": {
                ".validate": "newData.isString() && newData.val().length <= 40"
              },
              "win": {
                ".validate": "newData.isString() && newData.val().length <= 60"
              },
              "at": {
                ".validate": "newData.isNumber() && newData.val() <= now + 600000"
              },
              "ends": {
                ".validate": "newData.isNumber() && newData.val() <= now + 600000"
              },
              "$other": {
                ".validate": false
              }
            },
            "players": {
              "$p": {
                ".write": true,
                ".validate": "!newData.exists() || newData.hasChildren(['name', 'game', 'at'])",
                "name": {
                  ".validate": "newData.isString() && newData.val().length <= 40"
                },
                "game": {
                  ".validate": "newData.isString() && newData.val().length <= 20"
                },
                "team": {
                  ".validate": "newData.isString() && newData.val().length <= 10"
                },
                "hp": {
                  ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 200"
                },
                "max": {
                  ".validate": "newData.isNumber() && newData.val() >= 1 && newData.val() <= 200"
                },
                "kills": {
                  ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 999"
                },
                "deaths": {
                  ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 999"
                },
                "at": {
                  ".validate": "newData.isNumber() && newData.val() <= now + 600000"
                },
                "$other": {
                  ".validate": false
                }
              }
            },
            "hits": {
              "$h": {
                ".write": true,
                ".validate": "!newData.exists() || newData.hasChildren(['by', 'to', 'game', 'at'])",
                "by": {
                  ".validate": "newData.isString() && newData.val().length <= 40"
                },
                "to": {
                  ".validate": "newData.isString() && newData.val().length <= 40"
                },
                "game": {
                  ".validate": "newData.isString() && newData.val().length <= 20"
                },
                "kind": {
                  ".validate": "newData.isString() && newData.val().length <= 10"
                },
                "dmg": {
                  ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 200"
                },
                "at": {
                  ".validate": "newData.isNumber() && newData.val() <= now + 600000"
                },
                "$other": {
                  ".validate": false
                }
              }
            },
            "npc": {
              ".write": true,
              ".validate": "!newData.exists() || newData.hasChildren(['x', 'y', 'game', 'at'])",
              "x": {
                ".validate": "newData.isNumber() && newData.val() >= -3000 && newData.val() <= 5000"
              },
              "y": {
                ".validate": "newData.isNumber() && newData.val() >= -3000 && newData.val() <= 5000"
              },
              "to": {
                ".validate": "newData.isString() && newData.val().length <= 40"
              },
              "hp": {
                ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 500"
              },
              "game": {
                ".validate": "newData.isString() && newData.val().length <= 20"
              },
              "at": {
                ".validate": "newData.isNumber() && newData.val() <= now + 600000"
              },
              "$other": {
                ".validate": false
              }
            },
            "$other": {
              ".validate": false
            }
          },
          "$other": {
            ".validate": false
          }
        }
      }
    },
    "fx": {
      ".read": true,
      "$p": {
        ".write": true,
        ".validate": "!newData.exists() || newData.hasChildren(['name'])",
        "look": {
          ".validate": "newData.isString() && (newData.val() == 'zombie' || newData.val() == 'militant' || newData.val() == 'invisible' || newData.val() == 'vanish')"
        },
        "gun": {
          ".validate": "newData.isBoolean()"
        },
        "tat": {
          ".validate": "newData.isBoolean()"
        },
        "bong": {
          ".validate": "newData.isBoolean()"
        },
        "bongc": {
          ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 3"
        },
        "puff": {
          ".validate": "newData.isNumber() && newData.val() <= now + 60000"
        },
        "stoned": {
          ".validate": "newData.isNumber() && newData.val() <= now + 7200000"
        },
        "tweak": {
          ".validate": "newData.isNumber() && newData.val() <= now + 7200000"
        },
        "name": {
          ".validate": "newData.isString() && newData.val().length <= 40"
        },
        "$other": {
          ".validate": false
        }
      }
    },
    "ammo": {
      "$p": {
        ".read": true,
        ".write": true,
        ".validate": "!newData.exists() || newData.hasChildren(['period', 'used'])",
        "period": {
          ".validate": "newData.isString() && newData.val().length <= 12"
        },
        "used": {
          ".validate": "newData.isNumber() && newData.val() >= 0 && newData.val() <= 100"
        },
        "$other": {
          ".validate": false
        }
      }
    },
    "pets": {
      ".read": true,
      "$p": {
        ".write": true,
        ".validate": "!newData.exists() || newData.hasChildren(['name', 'a'])",
        "name": {
          ".validate": "newData.isString() && newData.val().length <= 40"
        },
        "a": {
          ".validate": "newData.isString() && newData.val().length <= 300"
        },
        "f": {
          ".validate": "newData.isString() && newData.val().length <= 2000"
        },
        "$other": {
          ".validate": false
        }
      }
    },
    "bongat": {
      "$o": {
        ".read": true,
        ".write": true,
        ".validate": "!newData.exists() || (newData.isString() && newData.val().length <= 80)"
      }
    },
    "cinema_clock": {
      "$c": {
        ".read": true,
        ".write": true,
        ".validate": "newData.isNumber() || !newData.exists()"
      }
    }
  }
}
```

2. Click **Publish**.

These rules only allow the small pieces Cinema uses (which video, who picked it and who last paused or played it,
play/pause, position, time, where the screen hangs, and whether guests may control it). Nothing else can be stored.

## 3. Turn on YouTube search (in your existing Google Script)
1. Open your **Hexed Access** Sheet → **Extensions → Apps Script**.
2. Replace the code with the new `access/hexed-access.gs` from GitHub and **Save**.
3. On the left, next to **Services**, click **+** → choose **YouTube Data API v3**
   → **Add**.
4. **Deploy → Manage deployments → pencil → Version: New version → Deploy**,
   and **Authorize** when asked (it asks for YouTube access so it can search).

Search allows roughly 100 new searches a day for free (repeats are cached for
6 hours). Pasting a YouTube link always works, even without search.

## 4. Send me the database link
Send the link from step 1.5. Once it's added and published, pad owners get the
**Watch together** button in their pads.
