---
title: "CSV_to_TIFF.rs"
slug: "csv-to-tiff"
summary: "Extremely fast CSV processeor that processes spatial vector data into rasters with the 4 statistical moments as individual raster layers"
tags: ["Rust"]
featured: true
---


## Overview

This project is a small CLI tool that takes CSV's of crop yield data, and convert them into TIFF rasters, which are easier to use in other data science projects. The dataset that we were working with was 100's of fields adding up to over 100,000,000 datapoints, so speed was the main goal.

The first step was to make this work effectivly at doing a single field for all years of data, then we can parallelize later. 

## Deserilization

To make data in the rust program easier to work with, the first step was to to take the CSV and deserilize it into a rust object, This meant creating a `Record` struct that can be used to deserialize all of the data for each row, then turn these records into a `VectorField` which represents all harvest years for a field. This vector field would also include the field's origin, and max values in lat/long, so we can rasterize the field later


## Rasterization
The Rasterization approach we used is simmilar to a hexbin, but insead of counts, you derive the statistical moments from the values in the bin. We also wanted all data in web mercator, instead of Lat/Long, so before rasterizing, we reproject the points to mercator. Then create a 2d array using `Ndarray`, then calculate the statistical moments. Then we can write this data to a TIFF, including the metadata


## Going fast
This was resonably fast on its own, processing the dataset in about 10 minutes, but I still wanted it to be faster. All of the previous steps were done so that the functions were pure(ish), meaning it is really easy to use `rayon` to parallelize since we can just map all of the file paths to the result of writing the final TIFF to storage. So we can check which, if any files failed to complete, and everything is done in parallel.


## End Result
This program was able to process the entire dataset in about a minute, which was fast enough for me and having this modified version of the dataset made doing all of the the other projects that I wanted to do so much easier, since it is really hard to process all of the data every time you wanted to do anything. Another major benefit is that TIFFS are way smaller than the CSV's, turning a 100Gb data set into around 10Gb. Now that I can quickly make this processed dataset, I can use it for other data analysis and machine learning projects.
