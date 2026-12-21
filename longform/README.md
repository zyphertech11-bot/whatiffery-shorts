# Long-form YouTube documentaries

Free pipeline, everything rendered in the cloud workspace (no paid generators):
- `engine/doc.js`: 16:9 three.js stage (ACES, bloom, grain, vignette), the sculpted car, salt flat, sky, Earth/Moon/Sun, 2D graphics helpers.
- `engine/voice.py`: narration from `script.txt` (Kokoro, voice af_heart chosen by the owner, speed .84) -> `build/vo.wav`, `build/timing.json`.
- `engine/score.py`: original music + sound design, ducked under the voice -> `build/mix.wav`.
- `engine/render.mjs`: `node render.mjs ../ep01 full out.mp4 [from-to] --fps 24` or `still <dir> t1,t2`. About 0.7 s per 1080p frame on 2 cores.
- `engine/make_earth.py`: Earth textures from Natural Earth land polygons (public domain, via npm world-atlas).
- Assets: Poly Haven HDRIs (CC0) via the three.js repo, Anton font (OFL) for thumbnails.

Episodes: `ep01` What If a Car Went 1,000,000 km/h? (16:18)
