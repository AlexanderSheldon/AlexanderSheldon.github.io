# Alexander Sheldon Portfolio

A static GitHub Pages portfolio featuring selected data analytics work, including OpenEarthMap semantic segmentation, coyote home-range analysis, an Eco Essentials dbt warehouse, and a Flask model monitoring demo.

## Preview locally

Open `index.html` in a browser. The site has no build step. Project filters use a bundled JavaScript file, and all projects are visible when JavaScript is disabled. Fonts load from Google Fonts when online, with system fallbacks. The coyote case study figures are bundled locally, so they also display in a `file://` preview.

## Project files

The Birds Nest case study is at `projects/ebird-pipeline/`. It covers my work on Bronze ingestion and the three Airflow DAGs, then follows a report of 95 mallards through Silver and Gold to the Streamlit dashboard. The pipeline diagram, DAG history and two dashboard views from our project demo are in `assets/ebird-*`.

The OpenEarthMap case study is at `projects/openearthmap-segmentation/`. Its `source/` folder contains copies of the training and comparison notebooks with saved outputs removed, plus the course report. Selected report figures, notebook comparisons, and cited U-Net/DeepLabV3+ architecture diagrams are in `assets/`. The coyote KDE/MCP case study is at `projects/coyote-home-range/`; its four provided project figures are in `assets/`, and the page links to the published source project. The original OpenEarthMap notebooks remain in the separate project folder; no coyote collar data or analysis code is included.

The Eco Essentials data warehouse case study is at `projects/ecoessentials-warehouse/`. Its bus matrix, star schema, and Tableau dashboard images are stored in `assets/`; the source dbt project is linked from the case study.

The model monitoring case study is at `projects/model-monitoring/`. The homepage card and case study use the same architecture diagram in `assets/Hexagonal.drawio.png`. The case study links to the Flask application and tests.

## Publish with GitHub Pages

In the repository settings, open **Pages** and deploy from the repository's default branch and root folder. The `index.html` file is the site entry point; no workflow or build command is required.

Dataset and source imagery credits are included in the project case study. The OpenEarthMap source imagery may have region-specific reuse terms.
