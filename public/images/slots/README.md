# GEOLOGS.LV image slots

Copy image files into this folder using the exact filenames shown in the website placeholders.
After copying a file, refresh the page. The image will automatically replace the filename and
description.

Main and company images:

- `main.png`
- `about-team.png`
- `about-equipment.png`

Service filenames use the service ID:

- `service-geo-hero.png`, `service-geo-01.png`, `service-geo-02.png`
- `service-water-hero.png`, `service-water-01.png`, `service-water-02.png`
- `service-pump-hero.png`, `service-pump-01.png`, `service-pump-02.png`
- `service-septic-hero.png`, `service-septic-01.png`, `service-septic-02.png`
- `service-sewerage-hero.png`, `service-sewerage-01.png`, `service-sewerage-02.png`
- `service-thermal-hero.png`, `service-thermal-01.png`, `service-thermal-02.png`
- `service-irrigation-hero.png`, `service-irrigation-01.png`, `service-irrigation-02.png`
- `service-geothermal-drilling-hero.png`, `service-geothermal-drilling-01.png`,
  `service-geothermal-drilling-02.png`
- `service-heat-pumps-hero.png`, `service-heat-pumps-01.png`, `service-heat-pumps-02.png`

Project filenames use the project ID:

- `project-valodzes-cover.png`, `project-valodzes-01.png`, `project-valodzes-02.png`,
  `project-valodzes-03.png`
- `project-geo-demo-cover.png`, `project-geo-demo-01.png`, `project-geo-demo-02.png`,
  `project-geo-demo-03.png`
- `project-thermal-demo-cover.png`, `project-thermal-demo-01.png`,
  `project-thermal-demo-02.png`, `project-thermal-demo-03.png`

The extension is part of the filename. For example, `main.jpg` will not replace the `main.png`
slot.

For the deployed static website, run `npm run build` and upload the updated `out` folder after
adding or replacing images.
