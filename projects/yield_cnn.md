---
title: "Field Productivty Convolutional Neural Network"
slug: "field-cnn"
summary: "A convolutional network model that could take RGB satellite data of a field, and predict how productive different parts of a field are"
tags: ["ML", "Python", "Pytorch"]
featured: true
---



## Overview
The main reason for taking on this project was to both, see if other models would be more effective at predicting yield and see if RGB data is enough to make this prediction. There have been many other models that have been made that use as much Satellite data as you could, primarly including Near infrared, which is really useful for seeing how much vegitation is on the ground. However, this satellite data is not as accesible as images of fields. If we could make an effective model with just RGB, it could be made more avalible to growers. 


The other goal was making the output of this model useful to growers. Most growers in the Canadian Praries are resonably aware of how much a field produces, but only to a field average. We could use this knowledge with a model that can predict yield productivty, and map out where a field could be losing a grower money.



## Data Cleaning and Aquisition
Since we need yield data, we can use data produced from my [Other Tool](/projects/csv-to-tiff), since it includes an average production of a small part of field. Since we want to make a model that is not specific to a crop, we will want to normalize these yield values. 

We can use the Sentinel II RGB data for ground images of a field. We found that certain times of the harvest growth were better at predicting the resulting yield, so we got images for multiple points in the growing season prior to harvest. This would make the basis of our input


## Model Architecture
For the model, we are using a architecture that is really similar to a U-net archetecture, with many layers of convolutions and pooling. The main diffrence between a standard U-net any the one I made was the use of a Long Short Term Memory Convolution or LSTM Convolution. The main purpose of this make the model better at catching patterns thoughout time, since we have images through out the season. This along with a temporal attention layer, which is used to weigh values by their time in the season. This made the model better at catching patterns through the season, instead of just making an inference with an image at the end of the season.


## Loss Function
The loss functions was a combination of Root Mean Squared Error, Mean Absoulte Error, and Gradient error. This was likley overkill, especally including Mean Absoulte Error.


## Results
By the end, this model had comparable error to other models that have been made with around 80% accuracy, which concidering the dataset, and application is resonable. Yield prediction has historically been really hard to get really high accuracy, since there are so many things that play into yield.


## Possible improvement 
There are quite a few ways that I could improve this model. First would be to change when the LSTM Convolution happens in the model, I used it right before the bottleneck of the U-net, when the dimensonality of the data is the highest. This really slows down the model.

---

This was a really fun project to take on, despite it taking an extremely long time (training took really long and I had alot of learning to do). This is another project that really chanllenged my communications, since I had a lot of meetings explaining how this model works to non-technical members of the team. It also challenged my ability to plan and organize, since there was alot of code that needed to be handled, and I waited far too long before refactoring and reorganizaing.
