import WplaceAPI from "@j0code/wplace-api"

const api = new WplaceAPI()


function downloadPOI() {
	const time = Math.floor(Date.now() / 1_000)
	const promises: Promise<any>[] = []

	for (let x = 0; x < 5; x++) {
		for (let y = 0; y < 5; y++) {
			const tile = api.downloadTile(x, y, `archive/${x}/${y}/${time}.png`)
			promises.push(tile)
		}
	}

	Promise.all(promises).then(() => {
		console.log("All tiles downloaded")
	})
}

downloadPOI()