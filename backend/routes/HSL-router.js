import express from "express";
import "dotenv/config";

const hslRouter = express.Router();

/**
 * @api {get} /api/v1/hsl/departures Get nearby bus departures
 * @apiName GetDepartures
 * @apiGroup HSL
 * @apiDescription Get the next six nearby bus departures using the Digitransit API.
 */
hslRouter.get("/departures", async (req, res) => {
  const query = `{
    stopsByRadius(lat: 60.25813, lon: 24.84423, radius: 700, first: 10) {
      edges {
        node {
          stop {
            name
            stoptimesWithoutPatterns(numberOfDepartures: 5) {
              serviceDay
              scheduledDeparture
              realtimeDeparture
              headsign
              trip {
                route {
                  shortName
                  mode
                }
              }
            }
          }
        }
      }
    }
  }`;

  try {
    const response = await fetch(
      "https://api.digitransit.fi/routing/v2/hsl/gtfs/v1",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "digitransit-subscription-key": process.env.DIGITRANSIT_API_KEY,
        },
        body: JSON.stringify({ query }),
      },
    );

    if (!response.ok) {
      throw new Error("HSL request failed");
    }

    const data = await response.json();

    if (data.errors) {
      throw new Error("HSL query failed");
    }

    const departures = [];

    for (const edge of data.data.stopsByRadius.edges) {
      const stop = edge.node.stop;

      for (const time of stop.stoptimesWithoutPatterns) {
        if (time.trip?.route?.mode === "BUS") {
          departures.push({
            stop: stop.name,
            line: time.trip.route.shortName,
            destination: time.headsign,
            time:
              time.serviceDay +
              (time.realtimeDeparture ?? time.scheduledDeparture),
          });
        }
      }
    }

    departures.sort((a, b) => a.time - b.time);

    res.json(departures.slice(0, 6));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not load HSL departures" });
  }
});

export default hslRouter;
