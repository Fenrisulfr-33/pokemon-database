# Technical Machines

Technical machines are moves that can be given to a pokemon if they are able to learn them. They are typically one time use.

## Format 

- `_id` is the object id of the tm in that specific game.
- `move` is the `_id` of the associated move
- `location` is an Array of location the tm can be located at.
- `craft` is the TM Machine recipe, or `null` if there is none.
  - `lp` is the League Points cost.
  - `materials` is an Array of `{ item, quantity }`.

`bw`, `swsh`, `bdsp`, `sv` and `za` are scraped from pokemondb
(`https://pokemondb.net/<game>/tms`) by
`node src/pokemon/webscraping/scrapeTms.js [games...]`. Only `sv` has a
`craft` key. The other files were converted from
`technical-machines/tms.js`. Sword/Shield TMs start at `_id` 0.

Scraping `swsh` also writes `../trs/swsh.json`, the Sword/Shield TRs, in
the same format except the move id is under `record`.

`../hms/` holds the HMs in the same format as the TMs, converted from
the old `hidden-machines/hms.js`. Games from `sm` on have no HMs.
Files are named after the learnset game keys they cover (`rb-ye`,
`dp-pt`).

## Example

```json
[
	{
		"_id": 1, // tm number
		"move": 1, // move _id
		"location": [
			"South Province (Area Five) (north)",
			...
		],
		"craft": {
			"lp": 400,
			"materials": [
				{ "item": "Lechonk Hair", "quantity": 3 },
				...
			]
		}
	}
]
```