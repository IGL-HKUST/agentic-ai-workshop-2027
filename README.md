# Agentic AI for Physical and Virtual Worlds

[Workshop website](https://igl-hkust.github.io/agentic-ai-workshop-2027/) · January 8, 2027 · HKUST, Clear Water Bay, Hong Kong

The site runs directly from the root of the main branch on GitHub Pages. To preview locally, run `python3 -m http.server 8000` in this folder and visit http://localhost:8000/.

## Program updates

- Edit the corresponding `.row` in `index.html` to change a talk title or time. The dialog reads this entry automatically.
- To add an abstract, find the speaker’s `article` by ID. Inside `.notes`, insert `<h4>Abstract</h4><p>…</p>` before the biography.
- Keep the matching `data-person` keys and article IDs in sync. Update `workshop.ics` (UTC), the sharing metadata, `preview.jpg` (1920 × 1080) and the opening and closing frames of `workshop.mp4` if event details change.
- The 10-second video uses H.264 and AAC with the MP4 index at the start for streaming. Its poster is `film-cover.jpg`. The hero illustration, `spatial-robot.png`, is the original artwork from the workshop presentation.

Inter is distributed under the SIL Open Font License in OFL.txt. Speaker materials were supplied for the workshop. The portrait of Yuan Liu comes from his [homepage](https://liuyuan-pal.github.io/), and support team portraits come from the [lab directory](https://liuyuan-pal.github.io/lab.html).

The [three-line HKUST signature](https://brand.hkust.edu.hk/profiles/ust/modules/custom/hkust_signature_affiliate/assets/images/ust.svg) is the standard English combination logo from the [HKUST Brand Guidelines, page 28](https://brand.hkust.edu.hk/sites/default/files/bm_folder/HKUST_Brand_guideline.pdf#page=31).
