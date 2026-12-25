// ==UserScript==
// @name        Google Photos Toolkit
// @description Bulk organize your media
// @version     3.4.1
// @author      xob0t
// @homepageURL https://github.com/antonchungfrantisak/Google-Photos-Toolkit#readme
// @supportURL  https://github.com/antonchungfrantisak/Google-Photos-Toolkit
// @match       *://photos.google.com/*
// @license     MIT
// @namespace   https://github.com/antonchungfrantisak/Google-Photos-Toolkit
// @icon        https://raw.githubusercontent.com/antonchungfrantisak/Google-Photos-Toolkit/main/media/icon.png
// @updateURL   https://raw.githubusercontent.com/antonchungfrantisak/Google-Photos-Toolkit/main/google_photos_toolkit.user.js
// @downloadURL https://raw.githubusercontent.com/antonchungfrantisak/Google-Photos-Toolkit/main/google_photos_toolkit.user.js
// @run-at      body
// @grant       GM_registerMenuCommand
// @grant       unsafeWindow
// @noframes    
// ==/UserScript==
(function () {
  'use strict';

  var gptkMainTemplate = (`
<div class="overlay"></div>
<div id="gptk" class="container">

  <!-- ── HEADER ─────────────────────────────────── -->
  <div class="header">
    <div class="header-info">
      <div class="header-icon">
        <svg width="18" height="18" viewBox="0 0 17 17" fill="currentColor">
          <path d="M6.838,11.784 L12.744,5.879 C13.916,6.484 15.311,6.372 16.207,5.477 C16.897,4.786 17.131,3.795 16.923,2.839 L15.401,4.358 L14.045,4.624 L12.404,2.999 L12.686,1.603 L14.195,0.113 C13.24,-0.095 12.248,0.136 11.557,0.827 C10.661,1.723 10.549,3.117 11.155,4.291 L5.249,10.197 C4.076,9.592 2.681,9.705 1.784,10.599 C1.096,11.29 0.862,12.281 1.069,13.236 L2.592,11.717 L3.947,11.452 L5.59,13.077 L5.306,14.473 L3.797,15.963 C4.752,16.17 5.744,15.94 6.434,15.249 C7.33,14.354 7.443,12.958 6.838,11.784 Z"></path>
        </svg>
      </div>
      <div class="header-text">GPTK</div>
    </div>
    <div class="header-steps">
      <span class="step-badge"><span>1</span></span> Source
      <span class="step-arrow">&rarr;</span>
      <span class="step-badge"><span>2</span></span> Filter
      <span class="step-arrow">&rarr;</span>
      <span class="step-badge"><span>3</span></span> Action
    </div>
    <div id="hide" title="Hide">
      <svg xmlns="http://www.w3.org/2000/svg" height="18" viewBox="0 -960 960 960" width="18"><path d="M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"/></svg>
    </div>
  </div>

  <!-- ── BODY: LEFT PANEL (Source + Filters) | RIGHT PANEL (Actions + Log) ── -->
  <div class="window-body">

    <!-- ─── LEFT: Source → Filters ────────────── -->
    <div class="sidebar scroll">

      <!-- STEP 1: Source -->
      <div class="panel-section">
        <div class="section-label"><span class="step-badge"><span>1</span></span> Select Source</div>
        <div class="sources">
          <div class="source">
            <input type="radio" name="source" id="library" class="sourceHeaderInput" checked="checked">
            <label class="sourceHeader" for="library">
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5-7l-3 3.72L9 13l-3 4h12l-4-5z"></path></svg>
              Library
            </label>
          </div>
          <div class="source">
            <input type="radio" name="source" id="search" class="sourceHeaderInput">
            <label class="sourceHeader" for="search">
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M20.49 19l-5.73-5.73C15.53 12.2 16 10.91 16 9.5A6.5 6.5 0 1 0 9.5 16c1.41 0 2.7-.47 3.77-1.24L19 20.49 20.49 19zM5 9.5C5 7.01 7.01 5 9.5 5S14 7.01 14 9.5 11.99 14 9.5 14 5 11.99 5 9.5z"></path></svg>
              Search
            </label>
          </div>
          <div class="source">
            <input type="radio" name="source" id="albums" class="sourceHeaderInput">
            <label class="sourceHeader" for="albums">
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 18H6V4h6v7l2.5-1.88L17 11V4h1v16zm-4.33-6L17 18H7l2.5-3.2 1.67 2.18 2.5-2.98z"></path></svg>
              Albums
            </label>
          </div>
          <div class="source">
            <input type="radio" name="source" id="sharedLinks" class="sourceHeaderInput">
            <label class="sourceHeader" for="sharedLinks">
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M17 7h-4v2h4c1.65 0 3 1.35 3 3s-1.35 3-3 3h-4v2h4c2.76 0 5-2.24 5-5s-2.24-5-5-5zm-6 8H7c-1.65 0-3-1.35-3-3s1.35-3 3-3h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-2zm-3-4h8v2H8z"></path></svg>
              Shared
            </label>
          </div>
          <div class="source">
            <input type="radio" name="source" id="favorites" class="sourceHeaderInput">
            <label class="sourceHeader" for="favorites">
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"></path></svg>
              Favorites
            </label>
          </div>
          <div class="source">
            <input type="radio" name="source" id="trash" class="sourceHeaderInput">
            <label class="sourceHeader" for="trash">
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M15 4V3H9v1H4v2h1v13c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V6h1V4h-5zm2 15H7V6h10v13zM9 8h2v9H9zm4 0h2v9h-2z"></path></svg>
              Trash
            </label>
          </div>
          <div class="source">
            <input type="radio" name="source" id="lockedFolder" class="sourceHeaderInput">
            <label class="sourceHeader" for="lockedFolder">
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"></path></svg>
              Locked
            </label>
          </div>
        </div>
      </div>

      <!-- STEP 2: Filters -->
      <div class="panel-section">
        <div class="section-label">
          <span class="step-badge"><span>2</span></span> Filters
          <div class="flex centered" title="Reset all filters" id="filterResetButton">
            <svg xmlns="http://www.w3.org/2000/svg" height="14" viewBox="0 -960 960 960" width="14"><path d="M440-122q-121-15-200.5-105.5T160-440q0-66 26-126.5T260-672l57 57q-38 34-57.5 79T240-440q0 88 56 155.5T440-202v80Zm80 0v-80q87-16 143.5-83T720-440q0-100-70-170t-170-70h-3l44 44-56 56-140-140 140-140 56 56-44 44h3q134 0 227 93t93 227q0 121-79.5 211.5T520-122Z"/></svg>
            Reset
          </div>
        </div>
      </div>

      <form class="filters-form">
        <details open class="include-albums">
          <summary>Select Albums</summary>
          <fieldset>
            <select size="5" multiple="multiple" class="select-multiple albums-select scroll" name="albumsInclude" required>
              <option value="" title="First Album">Press Refresh</option>
            </select>
            <div class="select-control-buttons-row">
              <div class="refresh-albums svg-container" title="Refresh Albums">
                <svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 -960 960 960" width="20"><path d="M482-160q-134 0-228-93t-94-227v-7l-64 64-56-56 160-160 160 160-56 56-64-64v7q0 100 70.5 170T482-240q26 0 51-6t49-18l60 60q-38 22-78 33t-82 11Zm278-161L600-481l56-56 64 64v-7q0-100-70.5-170T478-720q-26 0-51 6t-49 18l-60-60q38-22 78-33t82-11q134 0 228 93t94 227v7l64-64 56 56-160 160Z"></path></svg>
              </div>
              <button type="button" name="selectAll">All</button>
              <button type="button" name="resetAlbumSelection">Reset</button>
            </div>
            <div class="select-control-buttons-row">
              <button type="button" name="selectShared">Shared</button>
              <button type="button" name="selectNonShared">Non-Shared</button>
            </div>
          </fieldset>
        </details>

        <details open class="search">
          <summary>Search</summary>
          <fieldset>
            <label class="form-control">
              <legend>Search Query:</legend>
              <input name="searchQuery" value="" type="input" placeholder="Enter search query..." required>
            </label>
          </fieldset>
        </details>

        <details class="exclude-albums"><summary>Exclude Albums</summary><fieldset>
          <select size="5" multiple="multiple" class="select-multiple albums-select scroll" name="albumsExclude"><option value="" title="First Album">Press Refresh</option></select>
          <div class="select-control-buttons-row">
            <div class="refresh-albums svg-container" title="Refresh Albums"><svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 -960 960 960" width="20"><path d="M482-160q-134 0-228-93t-94-227v-7l-64 64-56-56 160-160 160 160-56 56-64-64v7q0 100 70.5 170T482-240q26 0 51-6t49-18l60 60q-38 22-78 33t-82 11Zm278-161L600-481l56-56 64 64v-7q0-100-70.5-170T478-720q-26 0-51 6t-49 18l-60-60q38-22 78-33t82-11q134 0 228 93t94 227v7l64-64 56 56-160 160Z"></path></svg></div>
            <button type="button" name="selectAll">All</button>
            <button type="button" name="resetAlbumSelection">Reset</button>
          </div>
          <div class="select-control-buttons-row">
            <button type="button" name="selectShared">Shared</button>
            <button type="button" name="selectNonShared">Non-Shared</button>
          </div>
        </fieldset></details>

        <details class="date-interval"><summary>Date Interval</summary><fieldset>
          <legend>From:</legend>
          <div class="flex centered input-wrapper">
            <input type="datetime-local" name="lowerBoundaryDate">
            <div class="date-reset flex centered" title="Reset Input" name="dateReset"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><path d="M 13.7851 49.5742 L 42.2382 49.5742 C 47.1366 49.5742 49.5743 47.1367 49.5743 42.3086 L 49.5743 13.6914 C 49.5743 8.8633 47.1366 6.4258 42.2382 6.4258 L 13.7851 6.4258 C 8.9101 6.4258 6.4257 8.8398 6.4257 13.6914 L 6.4257 42.3086 C 6.4257 47.1602 8.9101 49.5742 13.7851 49.5742 Z M 19.6913 38.3711 C 18.5429 38.3711 17.5820 37.4336 17.5820 36.2852 C 17.5820 35.7461 17.8163 35.2305 18.2382 34.8086 L 25.0351 27.9649 L 18.2382 21.1445 C 17.8163 20.7227 17.5820 20.2071 17.5820 19.6680 C 17.5820 18.4961 18.5429 17.5352 19.6913 17.5352 C 20.2539 17.5352 20.7460 17.7461 21.1679 18.1680 L 28.0117 25.0118 L 34.8554 18.1680 C 35.2539 17.7461 35.7695 17.5352 36.3085 17.5352 C 37.4804 17.5352 38.4413 18.4961 38.4413 19.6680 C 38.4413 20.2071 38.2070 20.7227 37.7851 21.1445 L 30.9648 27.9649 L 37.7851 34.8086 C 38.2070 35.2305 38.4413 35.7461 38.4413 36.2852 C 38.4413 37.4336 37.4804 38.3711 36.3085 38.3711 C 35.7695 38.3711 35.2539 38.1602 34.8788 37.7852 L 28.0117 30.8945 L 21.1444 37.7852 C 20.7460 38.1602 20.2773 38.3711 19.6913 38.3711 Z"/></svg></div>
          </div>
          <legend>To:</legend>
          <div class="flex centered input-wrapper">
            <input type="datetime-local" name="higherBoundaryDate">
            <div class="date-reset flex centered" title="Reset Input" name="dateReset"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><path d="M 13.7851 49.5742 L 42.2382 49.5742 C 47.1366 49.5742 49.5743 47.1367 49.5743 42.3086 L 49.5743 13.6914 C 49.5743 8.8633 47.1366 6.4258 42.2382 6.4258 L 13.7851 6.4258 C 8.9101 6.4258 6.4257 8.8398 6.4257 13.6914 L 6.4257 42.3086 C 6.4257 47.1602 8.9101 49.5742 13.7851 49.5742 Z M 19.6913 38.3711 C 18.5429 38.3711 17.5820 37.4336 17.5820 36.2852 C 17.5820 35.7461 17.8163 35.2305 18.2382 34.8086 L 25.0351 27.9649 L 18.2382 21.1445 C 17.8163 20.7227 17.5820 20.2071 17.5820 19.6680 C 17.5820 18.4961 18.5429 17.5352 19.6913 17.5352 C 20.2539 17.5352 20.7460 17.7461 21.1679 18.1680 L 28.0117 25.0118 L 34.8554 18.1680 C 35.2539 17.7461 35.7695 17.5352 36.3085 17.5352 C 37.4804 17.5352 38.4413 18.4961 38.4413 19.6680 C 38.4413 20.2071 38.2070 20.7227 37.7851 21.1445 L 30.9648 27.9649 L 37.7851 34.8086 C 38.2070 35.2305 38.4413 35.7461 38.4413 36.2852 C 38.4413 37.4336 37.4804 38.3711 36.3085 38.3711 C 35.7695 38.3711 35.2539 38.1602 34.8788 37.7852 L 28.0117 30.8945 L 21.1444 37.7852 C 20.7460 38.1602 20.2773 38.3711 19.6913 38.3711 Z"/></svg></div>
          </div>
          <hr>
          <div class="radio-group">
            <label class="form-control"><input name="intervalType" type="radio" value="include" checked="checked"><span>Include</span></label>
            <label class="form-control"><input name="intervalType" type="radio" value="exclude"><span>Exclude</span></label>
          </div>
          <hr>
          <div class="radio-group">
            <label class="form-control"><input name="dateType" type="radio" value="taken" checked="checked"><span>Date Taken</span></label>
            <label class="form-control"><input name="dateType" type="radio" value="uploaded"><span>Date Uploaded</span></label>
          </div>
        </fieldset></details>

        <details class="filename"><summary>Filename</summary><fieldset>
          <label class="form-control"><legend>Regex:</legend><input name="fileNameRegex" value="" type="input" placeholder="e.g. \.png$"></label>
          <div class="radio-group">
            <label class="form-control"><input name="fileNameMatchType" value="include" type="radio" checked="checked"> Include</label>
            <label class="form-control"><input name="fileNameMatchType" value="exclude" type="radio"> Exclude</label>
          </div>
        </fieldset></details>

        <details class="description"><summary>Description</summary><fieldset>
          <label class="form-control"><legend>Regex:</legend><input name="descriptionRegex" value="" type="input" placeholder="e.g. vacation"></label>
          <div class="radio-group">
            <label class="form-control"><input name="descriptionMatchType" value="include" type="radio" checked="checked"> Include</label>
            <label class="form-control"><input name="descriptionMatchType" value="exclude" type="radio"> Exclude</label>
          </div>
        </fieldset></details>

        <details class="space"><summary>Space</summary><fieldset><div class="radio-group">
          <label class="form-control"><input name="space" value="" type="radio" checked="checked"> Any</label>
          <label class="form-control"><input name="space" value="consuming" type="radio"> Consuming</label>
          <label class="form-control"><input name="space" value="non-consuming" type="radio"> Non-Consuming</label>
        </div></fieldset></details>

        <details class="similarity"><summary>Similarity</summary>
          <fieldset><span class="filter-note">Finds and groups similar images together. Best used with action Add to Album.</span></fieldset>
          <fieldset>
            <legend>Threshold</legend><div class="input-wrapper"><input name="similarityThreshold" type="number" placeholder="0.95" step="0.01" max="1" min="0"></div>
            <legend>Image height</legend><div class="input-wrapper"><input name="imageHeight" type="number" placeholder="Pixels" value="16"></div>
          </fieldset>
        </details>

        <details class="size"><summary>Size</summary><fieldset>
          <legend>More Than</legend><div class="input-wrapper"><input name="lowerBoundarySize" type="number" placeholder="Bytes"></div>
          <legend>Less Than</legend><div class="input-wrapper"><input name="higherBoundarySize" type="number" placeholder="Bytes"></div>
        </fieldset></details>

        <details class="resolution"><summary>Resolution</summary><fieldset>
          <legend>Min Width</legend><div class="input-wrapper"><input name="minWidth" type="number" placeholder="Pixels"></div>
          <legend>Max Width</legend><div class="input-wrapper"><input name="maxWidth" type="number" placeholder="Pixels"></div>
          <legend>Min Height</legend><div class="input-wrapper"><input name="minHeight" type="number" placeholder="Pixels"></div>
          <legend>Max Height</legend><div class="input-wrapper"><input name="maxHeight" type="number" placeholder="Pixels"></div>
        </fieldset></details>

        <details class="duration"><summary>Duration</summary><fieldset>
          <legend>Min Duration</legend><div class="input-wrapper"><input name="minDuration" type="number" min="0" step="0.1" placeholder="Seconds"></div>
          <legend>Max Duration</legend><div class="input-wrapper"><input name="maxDuration" type="number" min="0" step="0.1" placeholder="Seconds"></div>
        </fieldset></details>

        <details class="quality"><summary>Quality</summary><fieldset><div class="radio-group">
          <label class="form-control"><input name="quality" value="" type="radio" checked="checked"> Any</label>
          <label class="form-control"><input name="quality" value="original" type="radio"> Original</label>
          <label class="form-control"><input name="quality" value="storage-saver" type="radio"> Storage Saver</label>
        </div></fieldset></details>

        <details class="type"><summary>Type</summary><fieldset><div class="radio-group">
          <label class="form-control"><input name="type" value="" type="radio" checked="checked"> Any</label>
          <label class="form-control"><input name="type" value="image" type="radio"> Image</label>
          <label class="form-control"><input name="type" value="video" type="radio"> Video</label>
          <label class="form-control"><input name="type" value="live" type="radio"> Live Photo</label>
        </div></fieldset></details>

        <details class="upload-status"><summary>Upload Status</summary><fieldset><div class="radio-group">
          <label class="form-control"><input name="uploadStatus" value="" type="radio" checked="checked"> Any</label>
          <label class="form-control"><input name="uploadStatus" value="full" type="radio"> Full</label>
          <label class="form-control"><input name="uploadStatus" value="partial" type="radio"> Partial</label>
        </div></fieldset></details>

        <details class="archive"><summary>Archived</summary><fieldset><div class="radio-group">
          <label class="form-control"><input name="archived" value="" type="radio" checked="checked"> Any</label>
          <label class="form-control"><input name="archived" value="true" type="radio"> Yes</label>
          <label class="form-control"><input name="archived" value="false" type="radio"> No</label>
        </div></fieldset></details>

        <details class="owned"><summary>Ownership</summary><fieldset><div class="radio-group">
          <label class="form-control"><input name="owned" value="" type="radio" checked="checked"> Any</label>
          <label class="form-control"><input name="owned" value="true" type="radio"> Owned</label>
          <label class="form-control"><input name="owned" value="false" type="radio"> Not Owned</label>
        </div></fieldset></details>

        <details class="location"><summary>Location</summary><fieldset><div class="radio-group">
          <label class="form-control"><input name="hasLocation" value="" type="radio" checked="checked"> Any</label>
          <label class="form-control"><input name="hasLocation" value="true" type="radio"> Has Location</label>
          <label class="form-control"><input name="hasLocation" value="false" type="radio"> No Location</label>
        </div></fieldset>
        <fieldset>
          <legend>Bounding Box (optional)</legend>
          <span class="filter-note">Only items within this area are kept. Use decimal degrees (e.g. 48.85 for Paris).</span>
          <legend>South Latitude</legend><div class="input-wrapper"><input name="boundSouth" type="number" placeholder="-90 to 90" step="any" min="-90" max="90"></div>
          <legend>West Longitude</legend><div class="input-wrapper"><input name="boundWest" type="number" placeholder="-180 to 180" step="any" min="-180" max="180"></div>
          <legend>North Latitude</legend><div class="input-wrapper"><input name="boundNorth" type="number" placeholder="-90 to 90" step="any" min="-90" max="90"></div>
          <legend>East Longitude</legend><div class="input-wrapper"><input name="boundEast" type="number" placeholder="-180 to 180" step="any" min="-180" max="180"></div>
        </fieldset></details>

        <details class="favorite"><summary>Favorite</summary><fieldset><div class="radio-group">
          <label class="form-control"><input name="favorite" value="" type="radio" checked="checked"> Any</label>
          <label class="form-control"><input name="favorite" value="true" type="radio"> Yes</label>
          <label class="form-control"><input name="favorite" value="false" type="radio"> No</label>
        </div></fieldset></details>

        <hr>
        <fieldset class="exclude-shared"><label class="form-control checkbox-control"><input name="excludeShared" value="true" type="checkbox"><span>Exclude Shared Links</span></label></fieldset>
        <fieldset class="exclude-favorites"><label class="form-control checkbox-control"><input name="excludeFavorites" value="true" type="checkbox"><span>Exclude Favorites</span></label></fieldset>
        <fieldset class="sort-by-size"><label class="form-control checkbox-control"><input name="sortBySize" value="true" type="checkbox"><span>Sort by size</span></label></fieldset>
      </form>

      <form class="settings-form">
        <details class="settings"><summary>Advanced Settings</summary><fieldset>
          <legend>Max Concurrent Per-Item Requests</legend><div class="input-wrapper"><input name="maxConcurrentSingleApiReq" value="30" min="1" type="number" required></div>
          <legend>Max Concurrent Bulk Requests</legend><div class="input-wrapper"><input name="maxConcurrentBatchApiReq" value="3" min="1" type="number" required></div>
          <legend>API Operation Batch Size</legend><div class="input-wrapper"><input name="operationSize" value="250" max="500" min="1" type="number" required></div>
          <legend>Locked Folder API Operation Size</legend><div class="input-wrapper"><input name="lockedFolderOpSize" value="100" max="100" min="1" type="number" required></div>
          <legend>Bulk Info API Batch Size</legend><div class="input-wrapper"><input name="infoSize" value="5000" max="10000" min="1" type="number" required></div>
          <div class="settings-controls">
            <button name="save" type="submit" class="btn-primary">Save</button>
            <button name="default">Default</button>
          </div>
        </fieldset></details>
      </form>
    </div>

    <!-- ─── RIGHT: Actions + Log ─────────────── -->
    <div class="main">

      <!-- STEP 3: Actions -->
      <div class="action-bar">
        <div class="section-label"><span class="step-badge"><span>3</span></span> Choose Action</div>
        <div class="action-buttons">
          <button id="showExistingAlbumForm" title="Add To Existing Album">Add to Album</button>
          <button id="showNewAlbumForm" title="Add To New Album">New Album</button>
          <button type="button" id="removeFromAlbum" title="Remove items from their album (Albums source only)">Remove from Album</button>
          <button type="button" id="toTrash" title="Move To Trash">Trash</button>
          <button type="button" id="restoreTrash" title="Restore From Trash">Restore</button>
          <button type="button" id="toArchive" title="Archive">Archive</button>
          <button type="button" id="unArchive" title="Remove From Archive">Un-Archive</button>
          <button type="button" id="toFavorite" title="Set Favorite">Favorite</button>
          <button type="button" id="unFavorite" title="Remove From Favorites">Un-Favorite</button>
          <button type="button" id="lock" title="Move to Locked Folder">Lock</button>
          <button type="button" id="unLock" title="Move out of Locked Folder">Unlock</button>
          <button type="button" id="copyDescFromOther" title="Copy captions from EXIF to description">Copy EXIF Desc</button>
          <button type="button" id="setDateFromFilename" title="Set photo date from filename (like exiftool)">Date from Name</button>
          <button type="button" id="exportMetadata" title="Download metadata as a CSV file">Export Metadata</button>
          <div class="source-action-hint" hidden></div>
        </div>
        <div class="to-existing-container">
          <form id="toExistingAlbum" class="album-form" title="Add To Existing Album">
            <div class="refresh-albums svg-container" title="Refresh Albums"><svg xmlns="http://www.w3.org/2000/svg" height="22" viewBox="0 -960 960 960" width="22"><path d="M482-160q-134 0-228-93t-94-227v-7l-64 64-56-56 160-160 160 160-56 56-64-64v7q0 100 70.5 170T482-240q26 0 51-6t49-18l60 60q-38 22-78 33t-82 11Zm278-161L600-481l56-56 64 64v-7q0-100-70.5-170T478-720q-26 0-51 6t-49 18l-60-60q38-22 78-33t82-11q134 0 228 93t94 227v7l64-64 56 56-160 160Z"/></svg></div>
            <select id="existingAlbum" class="dropdown albums-select" name="targetAlbumMediaKeyExisting" required><option value="">Press Refresh</option></select>
            <button type="submit" class="btn-primary">Add</button>
          </form>
          <button class="return" title="Back to Actions">&larr; Back</button>
        </div>
        <div class="to-new-container">
          <form id="toNewAlbum" class="album-form" title="Add To A New Album">
            <input id="newAlbumName" type="text" placeholder="Album name..." required>
            <button type="submit" class="btn-primary">Create</button>
          </form>
          <button class="return" title="Back to Actions">&larr; Back</button>
        </div>
      </div>

      <!-- Filter preview + Log -->
      <div class="filter-preview" title="Filter Preview">
        <span>Filter: None</span>
      </div>
      <div class="button-container">
        <button id="stopProcess">Stop</button>
        <button id="clearLog">Clear Log</button>
      </div>
      <div id="logArea" class="logarea scroll"></div>
    </div>
  </div>

  <!-- ── FOOTER ─────────────────────────────────── -->
  <div class="footer">
    <div class="info-container"><a class="homepage-link" href="%homepage%" target="_blank">%version%</a></div>
    <div class="auto-scroll-container">
      <label for="autoScroll"><input type="checkbox" id="autoScroll" checked="checked"><span>Auto-scroll</span></label>
    </div>
  </div>
</div>

`);

  var buttonHtml = (`
<div
  id="gptk-button"
  role="button"
  class="U26fgb JRtysb WzwrXb YI2CVc G6iPcb"
  aria-label="GPTK"
  aria-disabled="false"
  tabindex="0"
  data-tooltip="Google Photos Toolkit"
  aria-haspopup="true"
  aria-expanded="false"
  data-dynamic="true"
  data-alignright="true"
  data-aligntop="true"
  data-tooltip-vertical-offset="-12"
  data-tooltip-horizontal-offset="0"
  style="transition: opacity 0.15s ease;"
>
  <div class="NWlf3e MbhUzd" jsname="ksKsZd"></div>
  <span jsslot="" class="MhXXcc oJeWuf"
    ><span class="Lw7GHd snByac">
      <svg width="24px" height="24px" viewBox="0 0 17 17" style="fill: #1a9fff">
        <g xmlns="http://www.w3.org/2000/svg" stroke-width="1">
          <path
            d="M6.838,11.784 L12.744,5.879 C13.916,6.484 15.311,6.372 16.207,5.477 C16.897,4.786 17.131,3.795 16.923,2.839 L15.401,4.358 L14.045,4.624 L12.404,2.999 L12.686,1.603 L14.195,0.113 C13.24,-0.095 12.248,0.136 11.557,0.827 C10.661,1.723 10.549,3.117 11.155,4.291 L5.249,10.197 C4.076,9.592 2.681,9.705 1.784,10.599 C1.096,11.29 0.862,12.281 1.069,13.236 L2.592,11.717 L3.947,11.452 L5.59,13.077 L5.306,14.473 L3.797,15.963 C4.752,16.17 5.744,15.94 6.434,15.249 C7.33,14.354 7.443,12.958 6.838,11.784 L6.838,11.784 Z"
          ></path>
        </g>
      </svg>
      <div class="oK50pe eLNT1d" aria-hidden="true" jsname="JjzL4d"></div></span
  ></span>
</div>

`);

  var css = (`
:root {    --accent: #3b82f6; --accent-hover: #60a5fa; --accent-muted: rgba(59, 130, 246, 0.15); --accent-glow: rgba(59, 130, 246, 0.25); --bg-base: #0c0c0e; --bg-raised: #111114; --bg-overlay: #161619; --bg-surface: #1c1c20; --bg-surface-hover: #242429; --bg-surface-active: #2a2a30; --border-subtle: rgba(255, 255, 255, 0.06); --border-default: rgba(255, 255, 255, 0.09); --border-strong: rgba(255, 255, 255, 0.14); --text-primary: #e4e4e8; --text-secondary: #9a9aa5; --text-tertiary: #65656f; --text-disabled: #45454d; --danger: #ef4444; --danger-muted: rgba(239, 68, 68, 0.12); --danger-hover: #f87171; --success: #34d399; --warning-text: #fbbf24; --overlay-filter: blur(12px) brightness(0.3) saturate(0.8); --radius-xs: 4px; --radius-sm: 6px; --radius-md: 8px; --radius-lg: 12px; --radius-xl: 16px; --ease: cubic-bezier(0.4, 0, 0.2, 1); --duration-fast: 0.12s; --duration: 0.2s; --shadow-panel: 0 24px 80px rgba(0, 0, 0, 0.6),                     0 0 0 1px var(--border-subtle); }.overlay {    position: absolute; display: none; left: 0; top: 0; width: 100%; height: 100%; z-index: 499; backdrop-filter: var(--overlay-filter); -webkit-backdrop-filter: var(--overlay-filter); transition: opacity var(--duration) var(--ease); }@media only screen and (min-width: 700px) {    .window-body {        display: grid; grid-template-columns: 300px 1fr; }}@media only screen and (max-width: 700px) {    .window-body {        display: flex; flex-direction: column; }    #gptk {        top: 0% !important; bottom: 0% !important; width: 100% !important; border-radius: 0 !important; .header-steps {            display: none; }        .sidebar {            flex: 1 1 0; min-height: 0; border-right: none; }        .main {            flex: 0 0 auto; height: auto !important; max-height: 40vh !important; border-top: 1px solid var(--border-subtle); }        #logArea {            max-height: 20vh; }    }}#gptk {    position: fixed; top: 4%; left: 50%; transform: translateX(-50%); width: 92%; bottom: 4%; min-height: 300px; max-width: 1280px; min-width: 300px; z-index: 500; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Roboto, sans-serif; font-size: 13px; line-height: 1.4; padding: 0; display: none; flex-direction: column; cursor: default; border-radius: var(--radius-xl); color-scheme: dark; background-color: var(--bg-base); color: var(--text-primary); border: 1px solid var(--border-subtle); box-shadow: var(--shadow-panel); box-sizing: border-box; overflow: hidden; * {        box-sizing: border-box; }    .flex { display: flex; }    .centered { align-items: center; }    .grid { display: grid; }    .columns { gap: 1px; margin-bottom: 1px; grid-auto-flow: column; }    hr {        border: none; margin: 0; width: 100%; border-bottom: 1px solid var(--border-subtle); }    button {        background-color: var(--bg-surface); color: var(--text-primary); cursor: pointer; border: 1px solid var(--border-default); align-items: center; display: inline-flex; gap: 5px; padding: 0 10px; border-radius: var(--radius-sm); height: 28px; font-size: 11.5px; font-weight: 500; letter-spacing: 0.02em; text-transform: uppercase; white-space: nowrap; transition: all var(--duration-fast) var(--ease); font-family: inherit; svg {            flex-shrink: 0; fill: currentColor; }    }    button:not(:disabled):not(.not-applicable):hover {        background-color: var(--bg-surface-hover); border-color: var(--border-strong); }    button:not(:disabled):not(.not-applicable):active {        background-color: var(--bg-surface-active); transform: scale(0.97); }    button:focus-visible {        outline: 2px solid var(--accent); outline-offset: 1px; }    button:disabled, button.not-applicable {        background-color: var(--bg-raised); color: var(--text-disabled); border-color: transparent; cursor: not-allowed; opacity: 0.5; svg { opacity: 0.4; }    }    button.btn-primary {        background-color: var(--accent); border-color: transparent; color: #fff; }    button.btn-primary:not(:disabled):hover {        background-color: var(--accent-hover); }    /* no general legend/label/button text-transform except inside specific contexts */    legend, label {        font-size: 12px; line-height: 16px; font-weight: 500; }    input[type="text"],    input[type="input"],    input[type="number"],    input[type="datetime-local"] {        background-color: var(--bg-raised); color: var(--text-primary); border: 1px solid var(--border-default); border-radius: var(--radius-sm); padding: 5px 10px; font-size: 12.5px; font-family: inherit; height: 30px; transition: border-color var(--duration-fast) var(--ease),                    box-shadow var(--duration-fast) var(--ease); width: 100%; }    input[type="text"]:focus,    input[type="input"]:focus,    input[type="number"]:focus,    input[type="datetime-local"]:focus {        outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow); }    input[type="text"]::placeholder,    input[type="input"]::placeholder,    input[type="number"]::placeholder {        color: var(--text-tertiary); }    select {        background-color: var(--bg-raised); color: var(--text-primary); border: 1px solid var(--border-default); border-radius: var(--radius-sm); font-size: 12px; font-family: inherit; transition: border-color var(--duration-fast) var(--ease); }    select:focus {        outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow); }    option.shared {        background-color: rgba(59, 130, 246, 0.1); }    option:checked {        background-color: var(--accent); color: white; }    .radio-group {        display: flex; flex-wrap: wrap; gap: 2px 12px; padding: 2px 0; }    .radio-group label,    .checkbox-control {        display: inline-flex; align-items: center; gap: 5px; cursor: pointer; padding: 3px 0; font-size: 12px; color: var(--text-secondary); transition: color var(--duration-fast) var(--ease); }    .radio-group label:hover,    .checkbox-control:hover {        color: var(--text-primary); }    input[type="radio"],    input[type="checkbox"] {        accent-color: var(--accent); }    .header {        padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; background: linear-gradient(135deg, rgba(59, 130, 246, 0.06) 0%, transparent 50%); border-bottom: 1px solid var(--border-subtle); gap: 12px; flex-shrink: 0; .header-info {            display: flex; align-items: center; gap: 10px; flex-shrink: 0; }        .header-icon {            color: var(--accent); display: flex; align-items: center; }        .header-text {            font-size: 15px; font-weight: 600; letter-spacing: -0.01em; color: var(--text-primary); }    }    .header-steps {        display: flex; align-items: center; gap: 8px; font-size: 11.5px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; color: var(--text-secondary); user-select: none; }    .step-badge {        display: inline-flex; align-items: center; justify-content: center; width: 20px; height: 20px; border-radius: 50%; background-color: var(--accent); color: #fff; font-size: 11px; font-weight: 700; line-height: 1; /* Parent labels set letter-spacing, which adds a trailing gap after the digit. */        letter-spacing: 0; flex-shrink: 0; /* Center the digit's visible height, not the font's ascent/descent box           (Segoe UI's tall ascent pushes digits ~1px low otherwise). */        > span {            text-box: trim-both cap alphabetic; }    }    .step-arrow {        color: var(--text-tertiary); font-size: 14px; font-weight: 400; }    #hide {        cursor: pointer; fill: var(--text-tertiary); display: flex; align-items: center; padding: 4px; border-radius: var(--radius-sm); transition: all var(--duration-fast) var(--ease); }    #hide:hover {        fill: var(--text-primary); background-color: var(--bg-surface-hover); }    .panel-section {        padding: 0; flex-shrink: 0; }    .panel-section + .panel-section {        border-top: 1px solid var(--border-subtle); padding-top: 2px; }    .section-label {        display: flex; align-items: center; gap: 8px; padding: 10px 4px 8px; font-size: 11.5px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-secondary); user-select: none; }    .sources {        gap: 3px; display: flex; flex-wrap: wrap; padding: 4px 0 8px; user-select: none; .sourceHeader {            display: inline-flex; align-items: center; gap: 5px; fill: var(--text-tertiary); color: var(--text-secondary); cursor: pointer; font-weight: 600; font-size: 11.5px; letter-spacing: 0.03em; text-transform: uppercase; transition: all var(--duration) var(--ease); border-radius: var(--radius-md); padding: 6px 10px; svg { transition: fill var(--duration-fast) var(--ease); }            span { line-height: 1; }        }        .source input { display: none; }        input:disabled + .sourceHeader {            cursor: not-allowed; color: var(--text-disabled); fill: var(--text-disabled); opacity: 0.4; }        input:not(:disabled) + .sourceHeader:hover {            fill: var(--text-primary); color: var(--text-primary); background-color: var(--bg-surface); }        .source input:checked + .sourceHeader {            background-color: var(--accent); fill: #fff; color: #fff; box-shadow: 0 2px 8px rgba(59, 130, 246, 0.35),                        inset 0 1px 0 rgba(255, 255, 255, 0.1); }    }    .action-bar {        display: flex; flex-direction: column; background-color: var(--bg-raised); user-select: none; border-bottom: 1px solid var(--border-subtle); min-height: 0; padding-top: 4px; .section-label {            padding: 6px 12px 4px; }        .action-buttons {            display: flex; flex-wrap: wrap; gap: 6px; padding: 4px 12px 8px; align-items: flex-start; }        .source-action-hint {            flex-basis: 100%; font-size: 11.5px; color: var(--warning-text); }        .action-group {            display: flex; flex-direction: column; gap: 4px; }        .action-group-label {            font-size: 9.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-tertiary); padding-left: 2px; }        .action-group-buttons {            display: flex; flex-wrap: wrap; gap: 3px; }        .to-existing-container,        .to-new-container {            display: none; flex-wrap: wrap; gap: 6px; padding: 8px 12px; align-items: center; }        .album-form {            display: flex; gap: 6px; align-items: center; flex: 1; min-width: 0; }        .album-form select {            flex: 1; min-width: 120px; max-width: 400px; height: 30px; }        .album-form input[type="text"] {            flex: 1; min-width: 120px; max-width: 300px; }        button.running {            background-color: var(--accent); border-color: var(--accent); color: #fff; animation: pulse-running 2s infinite; }        svg {            fill: currentColor; }    }    @keyframes pulse-running {        0%, 100% { opacity: 1; }        50% { opacity: 0.7; }    }    .refresh-albums {        cursor: pointer; fill: var(--text-secondary); background-color: var(--bg-surface); border-radius: var(--radius-sm); padding: 3px; border: 1px solid var(--border-default); transition: all var(--duration-fast) var(--ease); display: flex; justify-content: center; align-items: center; }    .refresh-albums:hover {        fill: var(--text-primary); background-color: var(--bg-surface-hover); }    .svg-container {        display: flex; justify-content: center; }    .window-body {        flex: 1 1 0; min-height: 0; overflow: hidden; }    .sidebar {        height: 100%; position: relative; display: flex; flex-direction: column; background-color: var(--bg-raised); overflow-y: auto; overflow-x: hidden; max-height: 100%; padding: 0 10px 10px 10px; border-right: 1px solid var(--border-subtle); form {            width: 100%; }        .filters-form {            flex: 1 1 auto; }        .settings-form {            margin-bottom: 4px; flex-shrink: 0; summary {                color: var(--text-tertiary); font-size: 12px; }        }        summary {            font-size: 12.5px; font-weight: 600; line-height: 20px; position: relative; overflow: hidden; margin-bottom: 2px; padding: 7px 8px; cursor: pointer; white-space: nowrap; text-overflow: ellipsis; border-radius: var(--radius-sm); flex-shrink: 0; transition: all var(--duration-fast) var(--ease); color: var(--text-secondary); }        summary:hover {            background-color: var(--bg-surface); color: var(--text-primary); }        summary::marker {            color: var(--text-tertiary); }        details[open] > summary {            color: var(--text-primary); }        details[open] > summary::marker {            color: var(--accent); }        details.filter-active > summary {            color: var(--accent); background-color: var(--accent-muted); }        details.filter-active > summary::marker {            color: var(--accent); }        fieldset.filter-active > label {            color: var(--accent); }        fieldset {            flex-direction: column; margin: 0 4px 0 16px; padding: 0; border: 0; font-weight: inherit; font-style: inherit; font-family: inherit; font-size: 100%; vertical-align: baseline; }        legend,        label {            display: block; width: 100%; margin-bottom: 4px; }        legend {            margin-bottom: 3px; color: var(--text-tertiary); text-transform: uppercase; font-size: 10.5px; letter-spacing: 0.05em; }        select {            width: 100%; }        .select-control-buttons-row {            display: flex; flex-wrap: wrap; height: auto; gap: 3px; margin-top: 4px; }        .input-wrapper {            margin-left: 0; margin-bottom: 8px; }        .sidebar-top {            display: flex; align-items: center; gap: 5px; padding: 8px 0 4px 0; }        #filterResetButton {            width: 100%; fill: var(--text-tertiary); color: var(--text-tertiary); cursor: pointer; border-radius: var(--radius-sm); padding: 5px 8px; transition: all var(--duration-fast) var(--ease); gap: 6px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; }        #filterResetButton:hover {            fill: var(--text-primary); color: var(--text-primary); background-color: var(--bg-surface); }        .form-control {            cursor: pointer; }        .warning-badge {            display: inline-block; color: var(--warning-text); background-color: rgba(251, 191, 36, 0.1); border: 1px solid rgba(251, 191, 36, 0.2); border-radius: var(--radius-xs); padding: 2px 8px; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 6px; }        .filter-note {            display: block; font-size: 11px; color: var(--text-tertiary); line-height: 1.4; margin-top: 2px; }        /* keep for backwards compat */        .warning {            color: var(--danger); }        .date-reset {            cursor: pointer; fill: var(--text-tertiary); stroke-width: 0; stroke-linejoin: round; stroke-linecap: round; height: 28px; width: 28px; stroke: var(--bg-base); transition: stroke-width 1s cubic-bezier(0, 2.5, 0.30, 2.5),                        fill var(--duration-fast) var(--ease); margin-left: 4px; border-radius: var(--radius-xs); }        .date-reset.clicked {            stroke-width: 2; }        .date-reset:hover {            fill: var(--text-secondary); }        .dateForm {            grid-template-columns: 3em 60% 1em; }        .settings-controls {            display: flex; flex-wrap: wrap; gap: 4px; padding: 6px 0; }    }    .main {        height: 100%; overflow: auto; display: grid; grid-auto-flow: row; grid-template-rows: auto auto auto 1fr; max-width: 100%; background-color: var(--bg-base); .filter-preview {            background-color: var(--bg-overlay); padding: 6px 14px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--border-subtle); svg {                flex-shrink: 0; opacity: 0.4; }            span {                text-wrap: pretty; font-size: 12px; color: var(--text-secondary); letter-spacing: 0.01em; }        }        #logArea {            height: 100%; font-family: 'SF Mono', 'Cascadia Code', 'Fira Code', 'JetBrains Mono',                         Consolas, 'Liberation Mono', Menlo, monospace; font-size: 12px; line-height: 1.6; overflow: auto; padding: 12px 16px; user-select: text; cursor: auto; color: var(--text-secondary); div {                padding: 1px 0; }            .error {                color: var(--danger); }            .success {                color: var(--success); }        }        .button-container {            background-color: var(--bg-raised); display: flex; gap: 4px; padding: 5px 10px; border-bottom: 1px solid var(--border-subtle); #stopProcess {                display: none; background-color: var(--danger); border-color: transparent; color: #fff; }            #stopProcess:hover {                background-color: var(--danger-hover); }        }    }    .footer {        width: 100%; padding: 6px 14px; height: 34px; background-color: var(--bg-raised); border-top: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; .auto-scroll-container {            label {                display: inline-flex; align-items: center; gap: 6px; cursor: pointer; margin: 0; span {                    font-size: 10.5px; color: var(--text-tertiary); font-weight: 500; text-transform: uppercase; letter-spacing: 0.04em; }            }        }        .info-container,        .info-container a {            font-family: 'SF Mono', 'Cascadia Code', Consolas, monospace; color: var(--text-tertiary); font-size: 10.5px; text-decoration: none; transition: color var(--duration-fast) var(--ease); }        .info-container a:hover {            color: var(--accent-hover); }    }    .scroll::-webkit-scrollbar {        width: 5px; height: 5px; }    .scroll::-webkit-scrollbar-corner {        background-color: transparent; }    .scroll::-webkit-scrollbar-thumb {        background-clip: padding-box; border-radius: 3px; background-color: var(--bg-surface-active); min-height: 30px; }    .scroll::-webkit-scrollbar-thumb:hover {        background-color: var(--text-tertiary); }    .scroll::-webkit-scrollbar-track {        background-color: transparent; }    .scroll::-webkit-scrollbar-thumb,    .scroll::-webkit-scrollbar-track {        visibility: hidden; }    .scroll:hover::-webkit-scrollbar-thumb,    .scroll:hover::-webkit-scrollbar-track {        visibility: visible; }}
`);

  function parseSize(value) {
      return parseInt(value ?? '0', 10);
  }
  function parseNumber(value) {
      return parseFloat(value ?? '');
  }
  function formatDate(value) {
      return value ? new Date(value).toLocaleString('en-GB') : null;
  }
  function pluralAlbums(keys, noun) {
      return Array.isArray(keys)
          ? `in the ${keys.length} ${noun} albums`
          : `in the ${noun} album`;
  }
  const rules = [
      { test: (f) => f.owned === 'true', describe: () => 'owned' },
      { test: (f) => f.owned === 'false', describe: () => 'not owned' },
      { test: (f) => f.space === 'consuming', describe: () => 'space consuming' },
      { test: (f) => f.space === 'non-consuming', describe: () => 'non-space consuming' },
      { test: (f) => f.uploadStatus === 'full', describe: () => 'fully uploaded' },
      { test: (f) => f.uploadStatus === 'partial', describe: () => 'partially uploaded' },
      { test: (f) => f.excludeShared === 'true', describe: () => 'non-shared' },
      { test: (f) => f.favorite === 'true', describe: () => 'favorite' },
      {
          test: (f) => f.excludeFavorites === 'true' || f.favorite === 'false',
          describe: () => 'non-favorite',
      },
      { test: (f) => f.quality === 'original', describe: () => 'original quality' },
      { test: (f) => f.quality === 'storage-saver', describe: () => 'storage-saver quality' },
      { test: (f) => f.hasLocation === 'true', describe: () => 'with location' },
      { test: (f) => f.hasLocation === 'false', describe: () => 'without location' },
      {
          test: (f) => Boolean(f.boundSouth && f.boundWest && f.boundNorth && f.boundEast),
          describe: (f) => `within area S${f.boundSouth} W${f.boundWest} N${f.boundNorth} E${f.boundEast}`,
      },
      { test: (f) => f.archived === 'true', describe: () => 'archived' },
      { test: (f) => f.archived === 'false', describe: () => 'non-archived' },
      {
          test: () => true,
          describe: (f) => {
              const typeMap = {
                  video: 'videos',
                  live: 'live photos',
                  image: 'images',
              };
              return typeMap[f.type ?? ''] ?? 'media';
          },
      },
      {
          test: (f) => !!f.searchQuery,
          describe: (f) => `in search results of query "${f.searchQuery}"`,
      },
      {
          test: (f) => !!f.fileNameRegex,
          describe: (f) => {
              const verb = f.fileNameMatchType === 'exclude' ? 'not matching' : 'matching';
              return `with filename ${verb} regex "${f.fileNameRegex}"`;
          },
      },
      {
          test: (f) => !!f.descriptionRegex,
          describe: (f) => {
              const verb = f.descriptionMatchType === 'exclude' ? 'not matching' : 'matching';
              return `with description ${verb} regex "${f.descriptionRegex}"`;
          },
      },
      {
          test: (f) => !!f.similarityThreshold,
          describe: (f) => `with similarity more than "${f.similarityThreshold}"`,
      },
      {
          test: (f) => parseSize(f.minWidth) > 0 || parseSize(f.maxWidth) > 0 || parseSize(f.minHeight) > 0 || parseSize(f.maxHeight) > 0,
          describe: (f) => {
              const parts = [];
              const minW = parseSize(f.minWidth);
              const maxW = parseSize(f.maxWidth);
              const minH = parseSize(f.minHeight);
              const maxH = parseSize(f.maxHeight);
              if (minW > 0)
                  parts.push(`width >= ${minW}px`);
              if (maxW > 0)
                  parts.push(`width <= ${maxW}px`);
              if (minH > 0)
                  parts.push(`height >= ${minH}px`);
              if (maxH > 0)
                  parts.push(`height <= ${maxH}px`);
              return `with resolution ${parts.join(', ')}`;
          },
      },
      {
          test: (f) => !isNaN(parseNumber(f.minDuration)) || !isNaN(parseNumber(f.maxDuration)),
          describe: (f) => {
              const minDuration = parseNumber(f.minDuration);
              const maxDuration = parseNumber(f.maxDuration);
              const parts = [];
              if (!isNaN(minDuration))
                  parts.push(`duration >= ${minDuration}s`);
              if (!isNaN(maxDuration))
                  parts.push(`duration <= ${maxDuration}s`);
              return `with ${parts.join(', ')}`;
          },
      },
      {
          test: (f) => parseSize(f.lowerBoundarySize) > 0 || parseSize(f.higherBoundarySize) > 0,
          describe: (f) => {
              const lo = parseSize(f.lowerBoundarySize);
              const hi = parseSize(f.higherBoundarySize);
              const parts = [];
              if (lo > 0)
                  parts.push(`larger than ${lo} bytes`);
              if (lo > 0 && hi > 0)
                  parts.push('and');
              if (hi > 0)
                  parts.push(`smaller than ${hi} bytes`);
              return parts;
          },
      },
      {
          test: (f) => !!f.albumsInclude,
          describe: (f) => pluralAlbums(f.albumsInclude ?? [], 'target'),
      },
      {
          test: (f) => !!f.albumsExclude,
          describe: (f) => ['excluding items', pluralAlbums(f.albumsExclude ?? [], 'selected')],
      },
      {
          test: (f) => Boolean(f.lowerBoundaryDate ?? f.higherBoundaryDate),
          describe: (f) => {
              const lo = formatDate(f.lowerBoundaryDate);
              const hi = formatDate(f.higherBoundaryDate);
              const parts = [];
              if (f.dateType === 'taken')
                  parts.push('taken');
              else if (f.dateType === 'uploaded')
                  parts.push('uploaded');
              if (lo && hi) {
                  parts.push(f.intervalType === 'exclude'
                      ? `before ${lo} and after ${hi}`
                      : `from ${lo} to ${hi}`);
              }
              else if (lo) {
                  parts.push(f.intervalType === 'exclude' ? `before ${lo}` : `after ${lo}`);
              }
              else if (hi) {
                  parts.push(f.intervalType === 'exclude' ? `after ${hi}` : `before ${hi}`);
              }
              return parts;
          },
      },
      { test: (f) => !!f.sortBySize, describe: () => 'sorted by size' },
  ];
  function validate(filter) {
      if (filter.lowerBoundaryDate &&
          filter.higherBoundaryDate &&
          filter.lowerBoundaryDate > filter.higherBoundaryDate) {
          return 'Error: Invalid Date Interval';
      }
      const lo = parseSize(filter.lowerBoundarySize);
      const hi = parseSize(filter.higherBoundarySize);
      if (lo > 0 && hi > 0 && lo >= hi) {
          return 'Error: Invalid Size Filter';
      }
      const bS = parseFloat(filter.boundSouth ?? '');
      const bN = parseFloat(filter.boundNorth ?? '');
      const hasSomeBounds = [bS, parseFloat(filter.boundWest ?? ''), bN, parseFloat(filter.boundEast ?? '')].some((v) => !isNaN(v));
      const hasAllBounds = [bS, parseFloat(filter.boundWest ?? ''), bN, parseFloat(filter.boundEast ?? '')].every((v) => !isNaN(v));
      if (hasSomeBounds && !hasAllBounds) {
          return 'Error: Bounding Box requires all four coordinates';
      }
      if (hasAllBounds && bS >= bN) {
          return 'Error: South latitude must be less than North latitude';
      }
      const minW = parseSize(filter.minWidth);
      const maxW = parseSize(filter.maxWidth);
      if (minW > 0 && maxW > 0 && minW >= maxW) {
          return 'Error: Invalid Resolution Filter (Width)';
      }
      const minH = parseSize(filter.minHeight);
      const maxH = parseSize(filter.maxHeight);
      if (minH > 0 && maxH > 0 && minH >= maxH) {
          return 'Error: Invalid Resolution Filter (Height)';
      }
      const minDuration = parseNumber(filter.minDuration);
      const maxDuration = parseNumber(filter.maxDuration);
      if (!isNaN(minDuration) && minDuration < 0) {
          return 'Error: Invalid Duration Filter (Min)';
      }
      if (!isNaN(maxDuration) && maxDuration < 0) {
          return 'Error: Invalid Duration Filter (Max)';
      }
      if (!isNaN(minDuration) && !isNaN(maxDuration) && minDuration >= maxDuration) {
          return 'Error: Invalid Duration Filter';
      }
      return null;
  }
  function generateFilterDescription(filter) {
      const error = validate(filter);
      if (error)
          return error;
      const parts = ['Filter: All'];
      for (const rule of rules) {
          if (rule.test(filter)) {
              const fragment = rule.describe(filter);
              if (Array.isArray(fragment)) {
                  parts.push(...fragment);
              }
              else {
                  parts.push(fragment);
              }
          }
      }
      const result = parts.join(' ');
      return result === 'Filter: All media' ? 'Filter: None' : result;
  }

  function getFormData(selector) {
      const form = {};
      const formElement = document.querySelector(selector);
      if (!formElement)
          return form;
      const formData = new FormData(formElement);
      for (const [key, value] of formData) {
          const strValue = typeof value === 'string' ? value : value.name;
          if (strValue) {
              if (Reflect.has(form, key)) {
                  if (!Array.isArray(form[key])) {
                      form[key] = [form[key]];
                  }
                  (form[key]).push(strValue);
              }
              else {
                  form[key] = strValue;
              }
          }
      }
      return form;
  }

  function disableActionBar(disabled) {
      const actions = document.querySelectorAll('.action-bar button, .action-bar input, .action-bar select');
      for (const action of actions) {
          action.disabled = disabled;
      }
  }

  /* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument */
  // The parser transforms raw untyped JSON arrays from Google's undocumented
  // batchexecute API into typed objects.  Every access into the response is
  // inherently `any`-typed, so the no-unsafe-* rules are expected here.
  /* eslint-disable @typescript-eslint/no-explicit-any */
  /*
    Notes:
    Add =w417-h174-k-no?authuser=0 to thumbnail URL to set custom size,
    remove 'video' watermark, remove auth requirement.
  */
  function libraryItemParse(itemData) {
      // Only the timeline (lcxiM) sends this entry, also for items without a location.
      // Search, Favorites and the upload-date list omit it: their location is unknown.
      const locationEntry = itemData?.at(-1)?.[129168200];
      return {
          mediaKey: itemData?.[0],
          timestamp: itemData?.[2],
          timezoneOffset: itemData?.[4],
          creationTimestamp: itemData?.[5],
          dedupKey: itemData?.[3],
          thumb: itemData?.[1]?.[0],
          resWidth: itemData?.[1]?.[1],
          resHeight: itemData?.[1]?.[2],
          isPartialUpload: itemData[12]?.[0] === 20,
          isArchived: itemData?.[13],
          isFavorite: itemData?.at(-1)?.[163238866]?.[0],
          duration: itemData?.at(-1)?.[76647426]?.[0],
          descriptionShort: itemData?.at(-1)?.[396644657]?.[0],
          isLivePhoto: itemData?.at(-1)?.[146008172] ? true : false,
          livePhotoDuration: itemData?.at(-1)?.[146008172]?.[1],
          isOwned: itemData[7]?.filter((subArray) => subArray.includes(27)).length === 0,
          geoLocation: locationEntry
              ? {
                  coordinates: locationEntry[1]?.[0],
                  name: locationEntry[1]?.[4]?.[0]?.[1]?.[0]?.[0],
              }
              : undefined,
      };
  }
  function libraryTimelinePage(data) {
      return {
          items: data?.[0]?.map((itemData) => libraryItemParse(itemData)),
          nextPageId: data?.[1],
          lastItemTimestamp: parseInt(data?.[2]),
      };
  }
  function libraryGenericPage(data) {
      return {
          items: data?.[0]?.map((itemData) => libraryItemParse(itemData)),
          nextPageId: data?.[1],
      };
  }
  function lockedFolderItemParse(itemData) {
      return {
          mediaKey: itemData?.[0],
          timestamp: itemData?.[2],
          creationTimestamp: itemData?.[5],
          dedupKey: itemData?.[3],
          duration: itemData?.at(-1)?.[76647426]?.[0],
      };
  }
  function lockedFolderPage(data) {
      return {
          nextPageId: data?.[0],
          items: data?.[1]?.map((itemData) => lockedFolderItemParse(itemData)),
      };
  }
  function linkParse(itemData) {
      return {
          mediaKey: itemData?.[6],
          linkId: itemData?.[17],
          itemCount: itemData?.[3],
      };
  }
  function linksPage(data) {
      return {
          items: data?.[0]?.map((itemData) => linkParse(itemData)),
          nextPageId: data?.[1],
      };
  }
  function albumParse(itemData) {
      return {
          mediaKey: itemData?.[0],
          ownerActorId: itemData?.[6]?.[0],
          title: itemData?.at(-1)?.[72930366]?.[1],
          thumb: itemData?.[1]?.[0],
          itemCount: itemData?.at(-1)?.[72930366]?.[3],
          creationTimestamp: itemData?.at(-1)?.[72930366]?.[2]?.[4],
          modifiedTimestamp: itemData?.at(-1)?.[72930366]?.[2]?.[9],
          timestampRange: [itemData?.at(-1)?.[72930366]?.[2]?.[5], itemData?.at(-1)?.[72930366]?.[2]?.[6]],
          isShared: itemData?.at(-1)?.[72930366]?.[4] ?? false,
          authKey: itemData?.at(-1)?.[72930366]?.[5] ?? undefined,
      };
  }
  function albumsPage(data) {
      return {
          items: data?.[0]?.map((itemData) => albumParse(itemData)),
          nextPageId: data?.[1],
      };
  }
  function partnerSharedItemParse(itemData) {
      return {
          mediaKey: itemData?.[0],
          thumb: itemData?.[1]?.[0],
          resWidth: itemData[1]?.[1],
          resHeight: itemData[1]?.[2],
          timestamp: itemData?.[2],
          timezoneOffset: itemData?.[4],
          creationTimestamp: itemData?.[5],
          dedupKey: itemData?.[3],
          saved: itemData?.[7]?.[3]?.[0] !== 20,
          isLivePhoto: itemData?.at(-1)?.[146008172] ? true : false,
          livePhotoDuration: itemData?.at(-1)?.[146008172]?.[1],
          duration: itemData?.at(-1)?.[76647426]?.[0],
      };
  }
  function albumItemParse(itemData) {
      return {
          mediaKey: itemData?.[0],
          thumb: itemData?.[1]?.[0],
          resWidth: itemData[1]?.[1],
          resHeight: itemData[1]?.[2],
          timestamp: itemData?.[2],
          timezoneOffset: itemData?.[4],
          creationTimestamp: itemData?.[5],
          dedupKey: itemData?.[3],
          isLivePhoto: itemData?.at(-1)?.[146008172] ? true : false,
          livePhotoDuration: itemData?.at(-1)?.[146008172]?.[1],
          duration: itemData?.at(-1)?.[76647426]?.[0],
      };
  }
  function trashItemParse(itemData) {
      return {
          mediaKey: itemData?.[0],
          thumb: itemData?.[1]?.[0],
          resWidth: itemData?.[1]?.[1],
          resHeight: itemData?.[1]?.[2],
          timestamp: itemData?.[2],
          timezoneOffset: itemData?.[4],
          creationTimestamp: itemData?.[5],
          dedupKey: itemData?.[3],
          duration: itemData?.at(-1)?.[76647426]?.[0],
      };
  }
  function actorParse(data) {
      return {
          actorId: data?.[0],
          gaiaId: data?.[1],
          name: data?.[11]?.[0],
          gender: data?.[11]?.[2],
          profilePhotoUrl: data?.[12]?.[0],
      };
  }
  function partnerSharedItemsPage(data) {
      return {
          nextPageId: data?.[0],
          items: data?.[1]?.map((itemData) => partnerSharedItemParse(itemData)),
          members: data?.[2]?.map((itemData) => actorParse(itemData)),
          partnerActorId: data?.[4],
          gaiaId: data?.[5],
      };
  }
  function albumItemsPage(data) {
      return {
          items: data?.[1]?.map((itemData) => albumItemParse(itemData)),
          nextPageId: data?.[2],
          mediaKey: data?.[3]?.[0],
          title: data?.[3]?.[1],
          owner: actorParse(data?.[3]?.[5]),
          startTimestamp: data?.[3]?.[2]?.[5],
          endTimestamp: data?.[3]?.[2]?.[6],
          lastActivityTimestamp: data?.[3]?.[2]?.[7],
          creationTimestamp: data?.[3]?.[2]?.[8],
          newestOperationTimestamp: data?.[3]?.[2]?.[9],
          itemCount: data?.[3]?.[21],
          authKey: data?.[3]?.[19],
          members: data?.[3]?.[9]?.map((itemData) => actorParse(itemData)),
      };
  }
  function trashPage(data) {
      return {
          items: data?.[0]?.map((itemData) => trashItemParse(itemData)),
          nextPageId: data?.[1],
      };
  }
  function itemBulkMediaInfoParse(itemData) {
      return {
          mediaKey: itemData?.[0],
          descriptionFull: itemData?.[1]?.[2],
          fileName: itemData?.[1]?.[3],
          timestamp: itemData?.[1]?.[6],
          timezoneOffset: itemData?.[1]?.[7],
          creationTimestamp: itemData?.[1]?.[8],
          size: itemData?.[1]?.[9],
          takesUpSpace: itemData?.[1]?.at(-1)?.[0] == null ? null : itemData?.[1]?.at(-1)?.[0] === 1,
          spaceTaken: itemData?.[1]?.at(-1)?.[1],
          isOriginalQuality: itemData?.[1]?.at(-1)?.[2] == null ? null : itemData?.[1]?.at(-1)?.[2] === 2,
      };
  }
  function itemInfoExtParse(itemData) {
      const source = [null, null];
      const sourceMap = {
          1: 'mobile',
          2: 'web',
          3: 'shared',
          4: 'partnerShared',
          7: 'drive',
          8: 'pc',
          11: 'gmail',
      };
      source[0] = itemData[0]?.[27]?.[0] ? sourceMap[itemData[0][27][0]] ?? null : null;
      const sourceMapSecondary = {
          1: 'android',
          3: 'ios',
      };
      source[1] = itemData[0]?.[27]?.[1]?.[2] ? sourceMapSecondary[itemData[0][27][1][2]] ?? null : null;
      let owner = null;
      if (itemData[0]?.[27]?.length > 0) {
          owner = actorParse(itemData[0]?.[27]?.[3]?.[0] ?? itemData[0]?.[27]?.[4]?.[0]);
      }
      if (!owner?.actorId) {
          owner = actorParse(itemData[0]?.[28]);
      }
      return {
          mediaKey: itemData[0]?.[0],
          dedupKey: itemData[0]?.[11],
          descriptionFull: itemData[0]?.[1],
          fileName: itemData[0]?.[2],
          timestamp: itemData[0]?.[3],
          timezoneOffset: itemData[0]?.[4],
          size: itemData[0]?.[5],
          resWidth: itemData[0]?.[6],
          resHeight: itemData[0]?.[7],
          cameraInfo: itemData[0]?.[23],
          albums: itemData[0]?.[19]?.map((album) => albumParse(album)),
          source,
          takesUpSpace: itemData[0]?.[30]?.[0] == null ? null : itemData[0]?.[30]?.[0] === 1,
          spaceTaken: itemData[0]?.[30]?.[1],
          isOriginalQuality: itemData[0]?.[30]?.[2] == null ? null : itemData[0][30][2] === 2,
          savedToYourPhotos: itemData[0]?.[12].filter((subArray) => subArray.includes(20)).length === 0,
          owner,
          geoLocation: {
              coordinates: itemData[0]?.[9]?.[0] ?? itemData[0]?.[13]?.[0],
              name: itemData[0]?.[13]?.[2]?.[0]?.[1]?.[0]?.[0],
              mapThumb: itemData?.[1],
          },
          other: itemData[0]?.[31],
      };
  }
  function itemInfoParse(itemData) {
      const knownKeys = ['15', '76647426', '146008172', '163238866', '225032867', '318563170', '525000000'];
      // extObj can be at position 9 or 15 depending on whether mediaKey comes from getAlbumPage or the library.
      // insdead of hardcoding - lookup based on whether the array contains the required keys.
      const extObj = itemData[0]?.find((x) => x && typeof x === 'object' && !Array.isArray(x) && Object.keys(x).some(k => knownKeys.includes(k)));
      return {
          mediaKey: itemData[0]?.[0],
          dedupKey: itemData[0]?.[3],
          resWidth: itemData[0]?.[1]?.[1],
          resHeight: itemData[0]?.[1]?.[2],
          isPartialUpload: itemData[0]?.[12]?.[0] === 20,
          timestamp: itemData[0]?.[2],
          timezoneOffset: itemData[0]?.[4],
          creationTimestamp: itemData[0]?.[5],
          downloadUrl: itemData?.[1],
          downloadOriginalUrl: itemData?.[7],
          savedToYourPhotos: extObj?.[163238866]?.length > 0,
          isArchived: itemData[0]?.[13],
          takesUpSpace: extObj?.[318563170]?.[0]?.[0] == null ? null : extObj?.[318563170]?.[0]?.[0] === 1,
          spaceTaken: extObj?.[318563170]?.[0]?.[1],
          isOriginalQuality: extObj?.[318563170]?.[0]?.[2] == null ? null : extObj?.[318563170]?.[0]?.[2] === 2,
          isFavorite: extObj?.[163238866]?.[0],
          duration: extObj?.[76647426]?.[0],
          isLivePhoto: extObj?.[146008172] ? true : false,
          livePhotoDuration: extObj?.[146008172]?.[1],
          livePhotoVideoDownloadUrl: extObj?.[146008172]?.[3],
          trashTimestamp: extObj?.[225032867]?.[0],
          descriptionFull: itemData[10],
          thumb: itemData[12],
          cameraInfo: itemData[0]?.[1]?.[8]?.[4],
      };
  }
  function bulkMediaInfo(data) {
      return data.map((itemData) => itemBulkMediaInfoParse(itemData));
  }
  function downloadTokenCheckParse(data) {
      return {
          fileName: data?.[0]?.[0]?.[0]?.[2]?.[0]?.[0],
          downloadUrl: data?.[0]?.[0]?.[0]?.[2]?.[0]?.[1],
          downloadSize: data?.[0]?.[0]?.[0]?.[2]?.[0]?.[2],
          unzippedSize: data?.[0]?.[0]?.[0]?.[2]?.[0]?.[3],
      };
  }
  function storageQuotaParse(data) {
      return {
          totalUsed: data?.[6]?.[0],
          totalAvailable: data?.[6]?.[1],
          usedByGPhotos: data?.[6]?.[3],
      };
  }
  function remoteMatchParse(itemData) {
      return {
          hash: itemData?.[0],
          mediaKey: itemData?.[1]?.[0],
          thumb: itemData?.[1]?.[1]?.[0],
          resWidth: itemData?.[1]?.[1]?.[1],
          resHeight: itemData?.[1]?.[1]?.[2],
          timestamp: itemData?.[1]?.[2],
          dedupKey: itemData?.[1]?.[3],
          timezoneOffset: itemData?.[1]?.[4],
          creationTimestamp: itemData?.[1]?.[5],
          duration: itemData?.[1]?.at(-1)?.[76647426]?.[0],
          cameraInfo: itemData?.[1]?.[1]?.[8],
      };
  }
  function remoteMatchesParse(data) {
      return data?.[0]?.map((itemData) => remoteMatchParse(itemData)) ?? [];
  }
  const parserRegistry = {
      'lcxiM': libraryTimelinePage,
      'nMFwOc': lockedFolderPage,
      'EzkLib': libraryGenericPage,
      'F2A0H': linksPage,
      'Z5xsfc': albumsPage,
      'snAcKc': albumItemsPage,
      'e9T5je': partnerSharedItemsPage,
      'zy0IHe': trashPage,
      'VrseUb': itemInfoParse,
      'fDcn4b': itemInfoExtParse,
      'EWgK9e': bulkMediaInfo,
      'dnv2s': downloadTokenCheckParse,
      'EzwWhf': storageQuotaParse,
      'swbisb': remoteMatchesParse,
  };
  function parser(data, rpcid) {
      // An empty album list is a valid page, distinct from a missing response.
      if (rpcid === 'Z5xsfc' && Array.isArray(data) && data.length === 0)
          return { items: [] };
      if (!data?.length)
          return null;
      const parserFn = parserRegistry[rpcid];
      if (parserFn)
          return parserFn(data);
      return null;
  }

  const windowGlobalData = {
      rapt: unsafeWindow.WIZ_global_data.Dbw5Ud,
      account: unsafeWindow.WIZ_global_data.oPEP7c,
      'f.sid': unsafeWindow.WIZ_global_data.FdrFJe,
      bl: unsafeWindow.WIZ_global_data.cfb2h,
      path: unsafeWindow.WIZ_global_data.eptZe,
      at: unsafeWindow.WIZ_global_data.SNlM0e,
  };

  /* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-argument */
  // Raw RPC responses from Google's batchexecute endpoint are untyped JSON.
  // The no-unsafe-* rules are expected for this low-level API layer.
  /* eslint-disable @typescript-eslint/no-explicit-any */
  /**
   * Error thrown by {@link Api.makeApiRequest}.
   *
   * `retryable` is false when Google answered with an error status in the
   * `wrb.fr` envelope (a deterministic rejection, e.g. an item the user does
   * not own). Retrying those only wastes time; callers that write in batches
   * use the flag to isolate the rejected items instead.
   */
  class ApiRequestError extends Error {
      constructor(message, options) {
          super(message);
          this.name = 'ApiRequestError';
          this.rpcid = options.rpcid;
          this.code = options.code;
          this.retryable = options.retryable;
      }
  }
  /** True for an error Google returned for this request, as opposed to a transport failure. */
  function isApiRejection(error) {
      return error instanceof ApiRequestError && !error.retryable;
  }
  /**
   * Thrown instead of retrying a request when the task that sent it was
   * stopped. The request may or may not have reached Google on an earlier
   * attempt, so its items are reported as not processed.
   */
  class TaskStoppedError extends Error {
      constructor(message) {
          super(message);
          this.name = 'TaskStoppedError';
      }
  }
  /** An envelope with neither a payload nor an error status. */
  class MissingPayloadError extends Error {
      constructor() {
          super('Missing payload in response');
          this.name = 'MissingPayloadError';
      }
  }
  class Api {
      constructor(options = {}) {
          this.isTaskActive = options.isTaskActive ?? (() => true);
      }
      /**
       * Reads the status code from a `wrb.fr` error envelope, e.g.
       * `["wrb.fr","w7TP3c",null,null,null,[3],"generic"]` → `3`.
       */
      static envelopeErrorCode(envelope) {
          const status = envelope[5];
          const code = Array.isArray(status) ? status[0] : status;
          return typeof code === 'number' ? code : undefined;
      }
      /**
       * Core RPC request with retry and response validation.
       *
       * Fixes #74, #85, #96, #110 — the Google batchexecute endpoint can
       * return empty bodies, HTTP errors, or responses without the expected
       * `wrb.fr` envelope (e.g. rate-limiting, timeouts).  Previously this
       * caused `JSON.parse(undefined)` to throw an opaque SyntaxError.
       * We now validate every step and retry with exponential backoff.
       *
       * Network errors, timeouts, HTTP errors, empty bodies and missing
       * envelopes are retried. An envelope that carries an error status
       * instead of a payload is a rejection: it throws a non-retryable
       * {@link ApiRequestError} right away. An envelope with neither a payload
       * nor an error status is retried (it can be transient); if every attempt
       * returns one, it is treated as a rejection too; a mix of missing
       * payloads and transport failures stays retryable. 3.3.0 already failed on
       * it, and successful writes in use return a payload, while rejected
       * batches of items the user doesn't own came back this way (#108, #151).
       *
       * @param rpcid - The RPC method identifier (e.g. `'lcxiM'`, `'EzkLib'`).
       * @param requestData - The payload to send, will be JSON-stringified.
       * @returns The parsed JSON payload from the `wrb.fr` envelope.
       */
      async makeApiRequest(rpcid, requestData) {
          const wrappedData = [[[rpcid, JSON.stringify(requestData), null, 'generic']]];
          const requestDataString = `f.req=${encodeURIComponent(JSON.stringify(wrappedData))}&at=${encodeURIComponent(windowGlobalData.at)}&`;
          const params = {
              rpcids: rpcid,
              'source-path': window.location.pathname,
              'f.sid': windowGlobalData['f.sid'],
              bl: windowGlobalData.bl,
              pageId: 'none',
              rt: 'c',
          };
          // If in locked folder, send rapt
          if (typeof windowGlobalData.rapt === 'string')
              params['rapt'] = windowGlobalData.rapt;
          const paramsString = Object.keys(params)
              .map((key) => `${key}=${encodeURIComponent(params[key])}`)
              .join('&');
          const url = `https://photos.google.com${windowGlobalData.path}data/batchexecute?${paramsString}`;
          let lastError = null;
          let missingPayloadAttempts = 0;
          for (let attempt = 1; attempt <= Api.MAX_RETRIES; attempt++) {
              // Checked before the first attempt too: a stopped run may still be
              // awaiting a read whose result would trigger a write.
              if (!this.isTaskActive()) {
                  throw new TaskStoppedError(`${rpcid} was not ${attempt > 1 ? 'retried' : 'sent'} because the task was stopped`);
              }
              try {
                  let response;
                  let responseBody;
                  try {
                      response = await fetch(url, {
                          headers: {
                              'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
                          },
                          body: requestDataString,
                          method: 'POST',
                          credentials: 'include',
                          signal: AbortSignal.timeout(Api.REQUEST_TIMEOUT_MS),
                      });
                      if (!response.ok) {
                          throw new Error(`HTTP ${response.status} ${response.statusText}`);
                      }
                      // The timeout signal also covers reading the body.
                      responseBody = await response.text();
                  }
                  catch (error) {
                      if (error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')) {
                          throw new Error(`Request timed out after ${Api.REQUEST_TIMEOUT_MS / 1000}s`);
                      }
                      throw error;
                  }
                  if (!responseBody) {
                      throw new Error('Empty response body');
                  }
                  const jsonLines = responseBody.split('\n').filter((line) => line.includes('wrb.fr'));
                  if (jsonLines.length === 0) {
                      throw new Error('No wrb.fr envelope found in response');
                  }
                  const envelope = JSON.parse(jsonLines[0])?.[0];
                  if (!Array.isArray(envelope)) {
                      throw new Error('Malformed wrb.fr envelope');
                  }
                  const payload = envelope[2];
                  if (payload === null || payload === undefined || payload === '') {
                      const code = Api.envelopeErrorCode(envelope);
                      if (code !== undefined) {
                          throw new ApiRequestError(`Google API error ${code} for ${rpcid}`, { rpcid, code, retryable: false });
                      }
                      throw new MissingPayloadError();
                  }
                  return JSON.parse(payload);
              }
              catch (error) {
                  if (isApiRejection(error)) {
                      console.error(`Error in ${rpcid} request:`, error.message);
                      throw error;
                  }
                  lastError = error instanceof Error ? error : new Error(String(error));
                  if (error instanceof MissingPayloadError)
                      missingPayloadAttempts++;
                  console.error(`Error in ${rpcid} request (attempt ${attempt}/${Api.MAX_RETRIES}):`, lastError.message);
                  if (attempt < Api.MAX_RETRIES) {
                      const delay = Api.RETRY_BASE_DELAY_MS * attempt;
                      await new Promise((resolve) => setTimeout(resolve, delay));
                  }
              }
          }
          throw new ApiRequestError(`${rpcid} request failed after ${Api.MAX_RETRIES} attempts: ${lastError?.message ?? 'unknown error'}`, 
          // Every attempt came back without a payload: Google consistently
          // refuses this request, so let write batches split it like a rejection.
          // If any attempt failed some other way, it may be transient: keep it retryable.
          { rpcid, retryable: missingPayloadAttempts < Api.MAX_RETRIES });
      }
      async getItemsByTakenDate(timestamp = null, source = null, pageId = null, pageSize = 500, parseResponse = true) {
          let sourceCode;
          if (source === 'library')
              sourceCode = 1;
          else if (source === 'archive')
              sourceCode = 2;
          else
              sourceCode = 3; // both
          const rpcid = 'lcxiM';
          const requestData = [pageId, timestamp, pageSize, null, 1, sourceCode];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getItemsByTakenDate:', error);
              throw error;
          }
      }
      async getItemsByUploadedDate(pageId = null, parseResponse = true) {
          const rpcid = 'EzkLib';
          const requestData = ['', [[4, 'ra', 0, 0]], pageId];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getItemsByUploadedDate:', error);
              throw error;
          }
      }
      async search(searchQuery, pageId = null, parseResponse = true) {
          const rpcid = 'EzkLib';
          const requestData = [searchQuery, null, pageId];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in search:', error);
              throw error;
          }
      }
      async getRemoteMatchesByHash(hashArray, parseResponse = true) {
          const rpcid = 'swbisb';
          const requestData = [hashArray, null, 3, 0];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getRemoteMatchesByHash:', error);
              throw error;
          }
      }
      async getFavoriteItems(pageId = null, parseResponse = true) {
          const rpcid = 'EzkLib';
          const requestData = ['Favorites', [[5, '8', 0, 9]], pageId];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getFavoriteItems:', error);
              throw error;
          }
      }
      async getTrashItems(pageId = null, parseResponse = true) {
          const rpcid = 'zy0IHe';
          const requestData = [pageId];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getTrashItems:', error);
              throw error;
          }
      }
      async getLockedFolderItems(pageId = null, parseResponse = true) {
          const rpcid = 'nMFwOc';
          const requestData = [pageId];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getLockedFolderItems:', error);
              throw error;
          }
      }
      async moveItemsToTrash(dedupKeyArray) {
          const rpcid = 'XwAOJf';
          const requestData = [null, 1, dedupKeyArray, 3];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response?.[0];
          }
          catch (error) {
              console.error('Error in moveItemsToTrash:', error);
              throw error;
          }
      }
      async restoreFromTrash(dedupKeyArray) {
          const rpcid = 'XwAOJf';
          const requestData = [null, 3, dedupKeyArray, 2];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response?.[0];
          }
          catch (error) {
              console.error('Error in restoreFromTrash:', error);
              throw error;
          }
      }
      async getSharedLinks(pageId = null, parseResponse = true) {
          const rpcid = 'F2A0H';
          const requestData = [pageId, null, 2, null, 3];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getSharedLinks:', error);
              throw error;
          }
      }
      async getAlbums(pageId = null, pageSize = 100, parseResponse = true) {
          const rpcid = 'Z5xsfc';
          const requestData = [pageId, null, null, null, 1, null, null, pageSize, [2], 5];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getAlbums:', error);
              throw error;
          }
      }
      async getAlbumPage(albumMediaKey, pageId = null, authKey = null, parseResponse = true) {
          const rpcid = 'snAcKc';
          const requestData = [albumMediaKey, pageId, null, authKey];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getAlbumPage:', error);
              throw error;
          }
      }
      async removeItemsFromAlbum(itemAlbumMediaKeyArray) {
          const rpcid = 'ycV3Nd';
          const requestData = [itemAlbumMediaKeyArray];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in removeItemsFromAlbum:', error);
              throw error;
          }
      }
      async createAlbum(albumName) {
          const rpcid = 'OXvT9d';
          const requestData = [albumName, null, 2];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              const albumMediaKey = response?.[0]?.[0];
              if (typeof albumMediaKey !== 'string' || !albumMediaKey) {
                  throw new Error(`Album "${albumName}" was not created: no album key in the response`);
              }
              return albumMediaKey;
          }
          catch (error) {
              console.error('Error in createAlbum:', error);
              throw error;
          }
      }
      async addItemsToAlbum(mediaKeyArray, albumMediaKey = null, albumName = null) {
          const rpcid = 'E1Cajb';
          let requestData = null;
          if (albumName)
              requestData = [mediaKeyArray, null, albumName];
          else if (albumMediaKey)
              requestData = [mediaKeyArray, albumMediaKey];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in addItemsToAlbum:', error);
              throw error;
          }
      }
      async addItemsToSharedAlbum(mediaKeyArray, albumMediaKey = null, albumName = null) {
          const rpcid = 'laUYf';
          let requestData = null;
          if (albumName)
              requestData = [mediaKeyArray, null, albumName];
          else if (albumMediaKey)
              requestData = [albumMediaKey, [2, null, mediaKeyArray.map((id) => [[id]]), null, null, null, [1]]];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in addItemsToSharedAlbum:', error);
              throw error;
          }
      }
      async setAlbumItemOrder(albumMediaKey, albumItemKeys, insertAfter = null) {
          const rpcid = 'QD9nKf';
          const albumItemKeysArray = albumItemKeys.map((item) => [[item]]);
          let requestData;
          if (insertAfter) {
              requestData = [albumMediaKey, null, 3, null, albumItemKeysArray, [[insertAfter]]];
          }
          else {
              requestData = [albumMediaKey, null, 1, null, albumItemKeysArray];
          }
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in setAlbumItemOrder:', error);
              throw error;
          }
      }
      async setFavorite(dedupKeyArray, action = true) {
          const actionCode = action ? 1 : 2;
          const mappedKeys = dedupKeyArray.map((item) => [null, item]);
          const rpcid = 'Ftfh0';
          const requestData = [mappedKeys, [actionCode]];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in setFavorite:', error);
              throw error;
          }
      }
      async setArchive(dedupKeyArray, action = true) {
          const actionCode = action ? 1 : 2;
          const mappedKeys = dedupKeyArray.map((item) => [null, [actionCode], [null, item]]);
          const rpcid = 'w7TP3c';
          const requestData = [mappedKeys, null, 1];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in setArchive:', error);
              throw error;
          }
      }
      async moveToLockedFolder(dedupKeyArray) {
          const rpcid = 'StLnCe';
          const requestData = [dedupKeyArray, []];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in moveToLockedFolder:', error);
              throw error;
          }
      }
      async removeFromLockedFolder(dedupKeyArray) {
          const rpcid = 'Pp2Xxe';
          const requestData = [dedupKeyArray];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in removeFromLockedFolder:', error);
              throw error;
          }
      }
      async getStorageQuota(parseResponse = true) {
          const rpcid = 'EzwWhf';
          const requestData = [];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getStorageQuota:', error);
              throw error;
          }
      }
      async getDownloadUrl(mediaKeyArray, authKey = null) {
          const rpcid = 'pLFTfd';
          const requestData = [mediaKeyArray, null, authKey];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response[0];
          }
          catch (error) {
              console.error('Error in getDownloadUrl:', error);
              throw error;
          }
      }
      async getDownloadToken(mediaKeyArray) {
          const rpcid = 'yCLA7';
          const mappedKeys = mediaKeyArray.map((id) => [id]);
          const requestData = [mappedKeys];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response[0];
          }
          catch (error) {
              console.error('Error in getDownloadToken:', error);
              throw error;
          }
      }
      async checkDownloadToken(dlToken, parseResponse = true) {
          const rpcid = 'dnv2s';
          const requestData = [[dlToken]];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in checkDownloadToken:', error);
              throw error;
          }
      }
      async removeItemsFromSharedAlbum(albumMediaKey, mediaKeyArray) {
          const rpcid = 'LjmOue';
          const requestData = [
              [albumMediaKey],
              [mediaKeyArray],
              [[null, null, null, [null, [], []], null, null, null, null, null, null, null, null, null, []]],
          ];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in removeItemsFromSharedAlbum:', error);
              throw error;
          }
      }
      async saveSharedMediaToLibrary(albumMediaKey, mediaKeyArray) {
          const rpcid = 'V8RKJ';
          const requestData = [mediaKeyArray, null, albumMediaKey];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in saveSharedMediaToLibrary:', error);
              throw error;
          }
      }
      async savePartnerSharedMediaToLibrary(mediaKeyArray) {
          const rpcid = 'Es7fke';
          const mappedKeys = mediaKeyArray.map((id) => [id]);
          const requestData = [mappedKeys];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in savePartnerSharedMediaToLibrary:', error);
              throw error;
          }
      }
      async getPartnerSharedMedia(partnerActorId, gaiaId, pageId, parseResponse = true) {
          const rpcid = 'e9T5je';
          const requestData = [pageId, null, [null, [[[2, 1]]], [partnerActorId], [null, gaiaId], 1]];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getPartnerSharedMedia:', error);
              throw error;
          }
      }
      async setItemGeoData(dedupKeyArray, center, visible1, visible2, scale, gMapsPlaceId) {
          const rpcid = 'EtUHOe';
          const mappedKeys = dedupKeyArray.map((dedupKey) => [null, dedupKey]);
          const requestData = [mappedKeys, [2, center, [visible1, visible2], [null, null, scale], gMapsPlaceId]];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in setItemGeoData:', error);
              throw error;
          }
      }
      async deleteItemGeoData(dedupKeyArray) {
          const rpcid = 'EtUHOe';
          const mappedKeys = dedupKeyArray.map((dedupKey) => [null, dedupKey]);
          const requestData = [mappedKeys, [1]];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in deleteItemGeoData:', error);
              throw error;
          }
      }
      async setItemsTimestamp(items) {
          const rpcid = 'DaSgWe';
          const requestData = [items.map((item) => [item.dedupKey, item.timestampSec, item.timezoneSec])];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in setItemsTimestamp:', error);
              throw error;
          }
      }
      async setItemDescription(dedupKey, description) {
          const rpcid = 'AQNOFd';
          const requestData = [null, description, dedupKey];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              return response;
          }
          catch (error) {
              console.error('Error in setItemDescription:', error);
              throw error;
          }
      }
      async getItemInfo(mediaKey, albumMediaKey = null, authKey = null, parseResponse = true) {
          const rpcid = 'VrseUb';
          const requestData = [mediaKey, null, authKey, null, albumMediaKey];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getItemInfo:', error);
              throw error;
          }
      }
      // Only works with mediaKey belonging to your library
      async getItemInfoExt(mediaKey, authKey = null, parseResponse = true) {
          const rpcid = 'fDcn4b';
          const requestData = [mediaKey, 1, authKey, null, 1];
          try {
              const response = await this.makeApiRequest(rpcid, requestData);
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getItemInfoExt:', error);
              throw error;
          }
      }
      async getBatchMediaInfo(mediaKeyArray, parseResponse = true) {
          const rpcid = 'EWgK9e';
          const mappedKeys = mediaKeyArray.map((id) => [id]);
          // prettier-ignore
          const requestData = [[[mappedKeys], [[null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, [], null, null, null, null, null, null, null, null, null, null, []]]]];
          try {
              let response = await this.makeApiRequest(rpcid, requestData);
              response = response?.[0]?.[1];
              if (parseResponse)
                  return parser(response, rpcid);
              return response;
          }
          catch (error) {
              console.error('Error in getBatchMediaInfo:', error);
              throw error;
          }
      }
  }
  Api.MAX_RETRIES = 3;
  Api.RETRY_BASE_DELAY_MS = 2000;
  Api.REQUEST_TIMEOUT_MS = 60_000;

  /** Google can return empty pages. Follow their tokens as long as they advance. */
  function getNextPageId(page, requestedPageId, seen) {
      const next = page?.nextPageId;
      if (next) {
          if (seen.has(next))
              throw new Error('Google returned a repeated page token');
          seen.add(next);
      }
      else if (requestedPageId && !page?.items?.length) {
          // Without a next token we cannot skip a missing continuation safely.
          throw new Error('A page came back empty in the middle of the list');
      }
      return next;
  }

  function dateToHHMMSS(date) {
      const options = { hour: '2-digit', minute: '2-digit', second: '2-digit' };
      return date.toLocaleTimeString('en-GB', options);
  }
  function timeToHHMMSS(time) {
      const seconds = Math.floor((time / 1000) % 60);
      const minutes = Math.floor((time / (1000 * 60)) % 60);
      const hours = Math.floor((time / (1000 * 60 * 60)) % 24);
      const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      return formattedTime;
  }
  function isPatternValid(pattern) {
      try {
          new RegExp(pattern);
          return true;
      }
      catch (e) {
          return e;
      }
  }
  function defer(fn) {
      return new Promise((resolve) => setTimeout(() => resolve(fn()), 0));
  }
  /**
   * Runs `mapItem` over `items`, at most `maxConcurrent` at a time, and returns
   * the results in order. After a failure no new items are started; the running
   * ones are awaited and the first error is rethrown.
   */
  async function mapWithConcurrency(items, maxConcurrent, mapItem) {
      const mappedItems = new Array(items.length);
      let nextIndex = 0;
      const failures = [];
      const runWorker = async () => {
          while (nextIndex < items.length && failures.length === 0) {
              const index = nextIndex++;
              try {
                  mappedItems[index] = await mapItem(items[index]);
              }
              catch (error) {
                  failures.push(error);
              }
          }
      };
      // Without a valid limit, read one at a time: no worker at all would return an empty list.
      const workerCount = maxConcurrent >= 1 ? Math.min(maxConcurrent, items.length) : 1;
      await Promise.all(Array.from({ length: workerCount }, runWorker));
      if (failures.length > 0)
          throw failures[0];
      return mappedItems;
  }
  /**
   * Like `Promise.all`, but waits for every promise to settle before rethrowing
   * the first rejection. A task's parallel reads then never outlive the task:
   * with `Promise.all`, one failure would end the run while sibling requests
   * were still pending.
   */
  async function allOrFirstError(promises) {
      const results = await Promise.allSettled(promises);
      const failed = results.find((result) => result.status === 'rejected');
      if (failed)
          throw failed.reason;
      return results.map((result) => result.value);
  }

  function log(logMessage, type = null) {
      const logPrefix = '[GPTK]';
      const now = new Date();
      const timestamp = dateToHHMMSS(now);
      const logDiv = document.createElement('div');
      logDiv.textContent = `[${timestamp}] ${logMessage}`;
      if (type)
          logDiv.classList.add(type);
      console.log(`${logPrefix} [${timestamp}] ${logMessage}`);
      try {
          const logContainer = document.querySelector('#logArea');
          if (logContainer) {
              logContainer.appendChild(logDiv);
              const autoScrollCheckbox = document.querySelector('#autoScroll');
              if (autoScrollCheckbox?.checked)
                  logDiv.scrollIntoView();
          }
      }
      catch (error) {
          console.error(`${logPrefix} [${timestamp}] ${String(error)}`);
      }
  }

  function splitArrayIntoChunks(arr, chunkSize = 500) {
      chunkSize = Math.max(1, Math.floor(chunkSize));
      const chunks = [];
      for (let i = 0; i < arr.length; i += chunkSize) {
          chunks.push(arr.slice(i, i + chunkSize));
      }
      return chunks;
  }

  const apiSettingsDefault = {
      maxConcurrentSingleApiReq: 3,
      maxConcurrentBatchApiReq: 3,
      operationSize: 250,
      lockedFolderOpSize: 100,
      infoSize: 5000,
  };

  function fileNameFilter(mediaItems, filter) {
      log('Filtering by filename');
      const regex = new RegExp(filter.fileNameRegex ?? '');
      let result = mediaItems;
      if (filter.fileNameMatchType === 'include')
          result = mediaItems.filter((item) => regex.test(item.fileName ?? ''));
      else if (filter.fileNameMatchType === 'exclude')
          result = mediaItems.filter((item) => !regex.test(item.fileName ?? ''));
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function descriptionFilter(mediaItems, filter) {
      log('Filtering by description');
      const regex = new RegExp(filter.descriptionRegex ?? '');
      let result = mediaItems;
      if (filter.descriptionMatchType === 'include')
          result = mediaItems.filter((item) => regex.test(item.descriptionFull ?? ''));
      else if (filter.descriptionMatchType === 'exclude')
          result = mediaItems.filter((item) => !regex.test(item.descriptionFull ?? ''));
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function sizeFilter(mediaItems, filter) {
      log('Filtering by size');
      let result = mediaItems;
      const maxSize = parseInt(filter.higherBoundarySize ?? '0');
      const minSize = parseInt(filter.lowerBoundarySize ?? '0');
      // An item with no known size can't be shown to be below or above a bound, so it never passes one.
      if (maxSize > 0) {
          result = result.filter((item) => typeof item.size === 'number' && item.size < maxSize);
      }
      if (minSize > 0) {
          result = result.filter((item) => typeof item.size === 'number' && item.size > minSize);
      }
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function resolutionFilter(mediaItems, filter) {
      log('Filtering by resolution');
      let result = mediaItems;
      const minW = parseInt(filter.minWidth ?? '0');
      const maxW = parseInt(filter.maxWidth ?? '0');
      const minH = parseInt(filter.minHeight ?? '0');
      const maxH = parseInt(filter.maxHeight ?? '0');
      // Unknown dimensions never pass a bound (the min bounds already rejected them via `?? 0`).
      if (minW > 0)
          result = result.filter((item) => typeof item.resWidth === 'number' && item.resWidth >= minW);
      if (maxW > 0)
          result = result.filter((item) => typeof item.resWidth === 'number' && item.resWidth <= maxW);
      if (minH > 0)
          result = result.filter((item) => typeof item.resHeight === 'number' && item.resHeight >= minH);
      if (maxH > 0)
          result = result.filter((item) => typeof item.resHeight === 'number' && item.resHeight <= maxH);
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function durationFilter(mediaItems, filter) {
      log('Filtering by duration');
      let result = mediaItems;
      const minDuration = parseFloat(filter.minDuration ?? '');
      const maxDuration = parseFloat(filter.maxDuration ?? '');
      if (!isNaN(minDuration)) {
          result = result.filter((item) => item.duration !== undefined && item.duration >= minDuration * 1000);
      }
      if (!isNaN(maxDuration)) {
          result = result.filter((item) => item.duration !== undefined && item.duration <= maxDuration * 1000);
      }
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function qualityFilter(mediaItems, filter) {
      log('Filtering by quality');
      let result = mediaItems;
      // An item whose quality is unknown matches neither choice.
      if (filter.quality === 'original')
          result = mediaItems.filter((item) => item.isOriginalQuality === true);
      else if (filter.quality === 'storage-saver')
          result = mediaItems.filter((item) => item.isOriginalQuality === false);
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function spaceFilter(mediaItems, filter) {
      log('Filtering by space');
      let result = mediaItems;
      // An item whose storage use is unknown matches neither choice.
      if (filter.space === 'consuming')
          result = mediaItems.filter((item) => item.takesUpSpace === true);
      else if (filter.space === 'non-consuming')
          result = mediaItems.filter((item) => item.takesUpSpace === false);
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function filterByDate(mediaItems, filter) {
      log('Filtering by date');
      let lowerBoundaryDate = new Date(filter.lowerBoundaryDate ?? '').getTime();
      let higherBoundaryDate = new Date(filter.higherBoundaryDate ?? '').getTime();
      lowerBoundaryDate = isNaN(lowerBoundaryDate) ? -Infinity : lowerBoundaryDate;
      higherBoundaryDate = isNaN(higherBoundaryDate) ? Infinity : higherBoundaryDate;
      let result = mediaItems;
      if (filter.intervalType === 'include') {
          if (filter.dateType === 'taken') {
              result = mediaItems.filter((item) => item.timestamp >= lowerBoundaryDate && item.timestamp <= higherBoundaryDate);
          }
          else if (filter.dateType === 'uploaded') {
              result = mediaItems.filter((item) => item.creationTimestamp >= lowerBoundaryDate && item.creationTimestamp <= higherBoundaryDate);
          }
      }
      else if (filter.intervalType === 'exclude') {
          if (filter.dateType === 'taken') {
              result = mediaItems.filter((item) => item.timestamp < lowerBoundaryDate || item.timestamp > higherBoundaryDate);
          }
          else if (filter.dateType === 'uploaded') {
              result = mediaItems.filter((item) => item.creationTimestamp < lowerBoundaryDate || item.creationTimestamp > higherBoundaryDate);
          }
      }
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function filterByMediaType(mediaItems, filter) {
      log('Filtering by media type');
      let result = mediaItems;
      if (filter.type === 'video')
          result = mediaItems.filter((item) => item.duration);
      else if (filter.type === 'image')
          result = mediaItems.filter((item) => !item.duration);
      else if (filter.type === 'live')
          result = mediaItems.filter((item) => item.isLivePhoto);
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function filterFavorite(mediaItems, filter) {
      log('Filtering favorites');
      let result = mediaItems;
      if (filter.favorite === 'true') {
          result = mediaItems.filter((item) => item.isFavorite !== false);
      }
      else if (filter.favorite === 'false' || filter.excludeFavorites) {
          result = mediaItems.filter((item) => item.isFavorite !== true);
      }
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  /**
   * Converts a latitude/longitude pair; an incomplete pair gives an empty list.
   * Both use the same unit, so one value above 360 shows that both are scaled.
   */
  function toDecimalDegrees(coordinates) {
      if (coordinates.length < 2 || !coordinates.every(Number.isFinite))
          return [];
      const isScaled = coordinates.some((coordinate) => Math.abs(coordinate) > 360);
      return isScaled ? coordinates.map((coordinate) => coordinate / 1e7) : coordinates;
  }
  function filterByLocation(mediaItems, filter) {
      log('Filtering by location');
      let result = mediaItems;
      if (filter.hasLocation === 'true') {
          result = result.filter((item) => item.geoLocation?.coordinates?.length);
      }
      else if (filter.hasLocation === 'false') {
          // An item whose location is unknown matches neither choice.
          result = result.filter((item) => item.geoLocation && !item.geoLocation.coordinates?.length);
      }
      const south = parseFloat(filter.boundSouth ?? '');
      const west = parseFloat(filter.boundWest ?? '');
      const north = parseFloat(filter.boundNorth ?? '');
      const east = parseFloat(filter.boundEast ?? '');
      const hasBounds = !isNaN(south) && !isNaN(west) && !isNaN(north) && !isNaN(east);
      if (hasBounds) {
          log(`Filtering by bounding box: S${south} W${west} N${north} E${east}`);
          result = result.filter((item) => {
              const coords = item.geoLocation?.coordinates;
              if (!coords?.length)
                  return false;
              const [lat, lng] = toDecimalDegrees(coords);
              if (lat === undefined || lng === undefined)
                  return false;
              if (lat < south || lat > north)
                  return false;
              // Handle boxes that cross the antimeridian (west > east)
              if (west <= east) {
                  return lng >= west && lng <= east;
              }
              else {
                  return lng >= west || lng <= east;
              }
          });
      }
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function filterOwned(mediaItems, filter) {
      log('Filtering owned');
      let result = mediaItems;
      if (filter.owned === 'true') {
          result = mediaItems.filter((item) => item.isOwned !== false);
      }
      else if (filter.owned === 'false') {
          result = mediaItems.filter((item) => item.isOwned !== true);
      }
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function filterByUploadStatus(mediaItems, filter) {
      log('Filtering by upload status');
      let result = mediaItems;
      if (filter.uploadStatus === 'full') {
          result = mediaItems.filter((item) => item.isPartialUpload === false);
      }
      else if (filter.uploadStatus === 'partial') {
          result = mediaItems.filter((item) => item.isPartialUpload === true);
      }
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  function filterArchived(mediaItems, filter) {
      log('Filtering archived');
      let result = mediaItems;
      if (filter.archived === 'true') {
          result = mediaItems.filter((item) => item.isArchived !== false);
      }
      else if (filter.archived === 'false') {
          result = mediaItems.filter((item) => item.isArchived !== true);
      }
      log(`Item count after filtering: ${result.length}`);
      return result;
  }
  async function processBatch(items, processFn, batchSize = 5, core) {
      const results = [];
      for (let i = 0; i < items.length; i += batchSize) {
          if (!core.isProcessRunning)
              return results;
          const batch = items.slice(i, i + batchSize);
          const batchResults = await allOrFirstError(batch.map((item) => {
              if (!core.isProcessRunning)
                  return Promise.resolve(null);
              return processFn(item);
          }));
          for (const r of batchResults) {
              if (r !== null)
                  results.push(r);
          }
          await defer(() => { });
      }
      return results;
  }
  // This being a userscript prevents it from using web workers.
  async function generateImageHash(hashSize, blob, core) {
      if (!blob)
          return null;
      if (!core.isProcessRunning)
          return null;
      const img = new Image();
      const url = URL.createObjectURL(blob);
      const isDecoded = await new Promise((resolve) => {
          img.onload = () => resolve(true);
          img.onerror = () => resolve(false);
          img.src = url;
      });
      if (!isDecoded) {
          URL.revokeObjectURL(url);
          log('Skipped a thumbnail the browser could not decode', 'error');
          return null;
      }
      if (!core.isProcessRunning) {
          URL.revokeObjectURL(url);
          return null;
      }
      await defer(() => { });
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx)
          return null;
      canvas.width = hashSize + 1;
      canvas.height = hashSize;
      ctx.drawImage(img, 0, 0, hashSize + 1, hashSize);
      URL.revokeObjectURL(url);
      if (!core.isProcessRunning)
          return null;
      const imageData = ctx.getImageData(0, 0, hashSize + 1, hashSize);
      const pixels = imageData.data;
      return await defer(() => {
          let hash = 0n;
          for (let y = 0; y < hashSize; y++) {
              for (let x = 0; x < hashSize; x++) {
                  const pos = (y * (hashSize + 1) + x) * 4;
                  const nextPos = (y * (hashSize + 1) + x + 1) * 4;
                  const gray1 = 0.299 * pixels[pos] + 0.587 * pixels[pos + 1] + 0.114 * pixels[pos + 2];
                  const gray2 = 0.299 * pixels[nextPos] + 0.587 * pixels[nextPos + 1] + 0.114 * pixels[nextPos + 2];
                  if (gray1 > gray2) {
                      hash |= 1n << BigInt(y * hashSize + x);
                  }
              }
          }
          return hash;
      });
  }
  /** Number of set bits in a 32-bit integer (SWAR popcount). */
  function popcount32(x) {
      x = x - ((x >>> 1) & 0x55555555);
      x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
      x = (x + (x >>> 4)) & 0x0f0f0f0f;
      return Math.imul(x, 0x01010101) >>> 24;
  }
  /**
   * Largest Hamming distance that still counts as similar: the largest integer `d` in `[0, maxBits]`
   * with `1 - d / bits >= similarityThreshold`, or -1 if there is none. It evaluates the same float
   * expression the comparison has always used, so `similarity >= threshold` and `distance <= result`
   * agree for every integer distance, whatever the rounding. Similarity only drops as the distance
   * grows, so the matching distances are a prefix of `0..maxBits`.
   */
  function maxSimilarDistance(bits, similarityThreshold, maxBits = bits) {
      let distance = -1;
      while (distance < maxBits && 1 - (distance + 1) / bits >= similarityThreshold)
          distance++;
      return distance;
  }
  /** Reads `length` (1..32) bits starting at bit `start` of the hash stored at `words[base..]`. */
  function readBits(words, base, start, length) {
      const word = start >>> 5;
      const shift = start & 31;
      let value = words[base + word] >>> shift;
      if (shift + length > 32)
          value |= words[base + word + 1] << (32 - shift);
      return length === 32 ? value >>> 0 : (value & ((1 << length) - 1)) >>> 0;
  }
  /** Bucket key for bits `[start, end)` of a hash: the bits themselves, or an FNV-1a fold when wider than 32. */
  function chunkKey(words, base, start, end) {
      if (end - start <= 32)
          return readBits(words, base, start, end - start);
      let key = 0x811c9dc5;
      for (let pos = start; pos < end; pos += 32) {
          key = Math.imul(key ^ readBits(words, base, pos, Math.min(32, end - pos)), 0x01000193) >>> 0;
      }
      return key;
  }
  /**
   * Bucketing only pays off when chunk values are rare. For uniformly random hashes, an image's
   * `chunks` lookups return about `chunks / 2^chunkWidth` of all group leaders (counting repeats).
   * Buckets are used only while that is at most this fraction; beyond it the map lookups and
   * bookkeeping cost about as much as they save, so grouping falls back to the linear scan.
   * For 64-bit hashes this means chunks of at least 5 bits, i.e. thresholds of about 0.82 and up.
   */
  const MAX_BUCKET_HIT_FRACTION = 0.5;
  const YIELD_INTERVAL_MS = 50;
  const PROGRESS_LOG_INTERVAL_MS = 3000;
  /**
   * Greedy leader clustering: each image, in input order, joins the earliest-created group whose
   * first image (leader) is within `similarityThreshold`, or starts a new group. Returns the groups
   * with more than one image.
   *
   * Checking every leader is O(n²) when most images are unique, so leaders are indexed by chunks of
   * their hash. Split into `maxDistance + 1` disjoint chunks, two hashes that differ in at most
   * `maxDistance` bits agree exactly on at least one chunk (pigeonhole), so only leaders that share
   * a chunk with the image can match. Taking the smallest matching group index among them gives
   * the same groups as checking every leader in order.
   */
  async function groupSimilarImages(imageHashes, similarityThreshold, hashSize = 8, core) {
      const count = imageHashes.length;
      const bits = hashSize * hashSize;
      if (!core.isProcessRunning)
          return [];
      // Pack every hash into 32-bit words once, so comparisons never touch BigInt.
      // Large inputs take a while (45k × 32 words at hashSize 32), so keep yielding and honor Stop.
      let wordsPerHash = Math.max(1, Math.ceil(bits / 32));
      let spanBits = bits; // Bits in which hashes can differ; every hash is zero above this.
      for (const { hash } of imageHashes) {
          if (hash < 0n)
              throw new RangeError('groupSimilarImages expects non-negative hashes');
          if (hash >> BigInt(spanBits) !== 0n) {
              while (hash >> BigInt(wordsPerHash * 32) !== 0n)
                  wordsPerHash++;
              spanBits = wordsPerHash * 32;
          }
      }
      const words = new Uint32Array(count * wordsPerHash);
      let packYield = performance.now();
      for (let i = 0; i < count; i++) {
          if ((i & 255) === 0 && i > 0 && performance.now() - packYield >= YIELD_INTERVAL_MS) {
              await defer(() => { });
              if (!core.isProcessRunning)
                  return [];
              packYield = performance.now();
          }
          let hash = imageHashes[i].hash;
          for (let w = 0; w < wordsPerHash; w++) {
              words[i * wordsPerHash + w] = Number(hash & 0xffffffffn);
              hash >>= 32n;
          }
      }
      const maxDistance = maxSimilarDistance(bits, similarityThreshold, spanBits);
      const isWithin = (a, b) => {
          const baseA = a * wordsPerHash;
          const baseB = b * wordsPerHash;
          let distance = 0;
          for (let w = 0; w < wordsPerHash; w++) {
              distance += popcount32(words[baseA + w] ^ words[baseB + w]);
              if (distance > maxDistance)
                  return false;
          }
          return true;
      };
      const chunkCount = maxDistance + 1;
      const minChunkWidth = chunkCount > 0 ? Math.floor(spanBits / chunkCount) : 0;
      const useBuckets = minChunkWidth >= 1 && chunkCount / 2 ** minChunkWidth <= MAX_BUCKET_HIT_FRACTION;
      const chunkBounds = [];
      if (useBuckets) {
          for (let c = 0; c <= chunkCount; c++)
              chunkBounds.push(Math.floor((c * spanBits) / chunkCount));
      }
      // buckets[chunk] maps a chunk value to the indexes of groups whose leader has it, ascending.
      const buckets = useBuckets ? Array.from({ length: chunkCount }, () => new Map()) : [];
      const imageKeys = new Array(useBuckets ? chunkCount : 0);
      // Last image that checked each group, to skip leaders found through several chunks.
      const checkedBy = new Int32Array(useBuckets ? count : 0).fill(-1);
      const groups = [];
      const leaders = [];
      log(`Grouping similar images: 0/${count} (${useBuckets ? `${chunkCount} hash chunks` : 'linear scan'})`);
      let lastYield = performance.now();
      let lastLog = lastYield;
      const logStep = Math.max(1, Math.ceil(count / 20));
      let nextLogAt = logStep;
      for (let i = 0; i < count; i++) {
          if ((i & 7) === 0 && i > 0) {
              const now = performance.now();
              if (i >= nextLogAt || now - lastLog >= PROGRESS_LOG_INTERVAL_MS) {
                  log(`Grouping similar images: ${i}/${count}`);
                  lastLog = now;
                  while (nextLogAt <= i)
                      nextLogAt += logStep;
              }
              if (now - lastYield >= YIELD_INTERVAL_MS) {
                  await defer(() => { });
                  lastYield = performance.now();
              }
          }
          if (!core.isProcessRunning)
              return groups;
          let match = -1;
          if (useBuckets) {
              const base = i * wordsPerHash;
              for (let c = 0; c < chunkCount; c++) {
                  const key = chunkKey(words, base, chunkBounds[c], chunkBounds[c + 1]);
                  imageKeys[c] = key;
                  const candidates = buckets[c].get(key);
                  if (!candidates)
                      continue;
                  for (const group of candidates) {
                      // Candidates are ascending, so nothing further in this list can beat the current match.
                      if (match !== -1 && group >= match)
                          break;
                      if (checkedBy[group] === i)
                          continue;
                      checkedBy[group] = i;
                      if (isWithin(i, leaders[group])) {
                          match = group;
                          break;
                      }
                  }
              }
          }
          else if (chunkCount > 0) {
              for (let group = 0; group < leaders.length; group++) {
                  if (isWithin(i, leaders[group])) {
                      match = group;
                      break;
                  }
              }
          }
          if (match !== -1) {
              groups[match].push(imageHashes[i]);
              continue;
          }
          const group = groups.length;
          groups.push([imageHashes[i]]);
          leaders.push(i);
          for (let c = 0; c < imageKeys.length; c++) {
              const bucket = buckets[c];
              const list = bucket.get(imageKeys[c]);
              if (list)
                  list.push(group);
              else
                  bucket.set(imageKeys[c], [group]);
          }
      }
      log(`Grouping similar images: ${count}/${count}`);
      return groups.filter((group) => group.length > 1);
  }
  async function fetchImageBlobs(mediaItems, maxConcurrency, imageHeight, core) {
      const fetchWithLimit = async (item, retries = 3) => {
          for (let attempt = 1; attempt <= retries; attempt++) {
              if (!core.isProcessRunning)
                  return null;
              const url = item.thumb + `=h${imageHeight}`;
              try {
                  const response = await fetch(url, {
                      cache: 'force-cache',
                      credentials: 'include',
                      signal: AbortSignal.timeout(10000),
                  });
                  if (!response.ok)
                      throw new Error(`HTTP ${response.status}`);
                  if (!core.isProcessRunning)
                      return null;
                  const blob = await response.blob();
                  return { ...item, blob };
              }
              catch (error) {
                  const errMsg = error instanceof Error ? error.message : String(error);
                  if (attempt < retries) {
                      log(`Attempt ${attempt} failed for ${item.mediaKey} (${errMsg}). Retrying...`, 'error');
                      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
                  }
                  else {
                      log(`Failed to fetch thumb ${item.mediaKey} after ${retries} attempts. Final error: ${errMsg}`, 'error');
                      return null;
                  }
              }
          }
          return null;
      };
      const results = [];
      const queue = [...mediaItems];
      const worker = async () => {
          while (queue.length > 0) {
              if (!core.isProcessRunning)
                  return;
              const item = queue.shift();
              if (!item)
                  continue;
              const result = await fetchWithLimit(item);
              if (result)
                  results.push(result);
          }
      };
      const workers = Array.from({ length: maxConcurrency }, () => worker());
      await Promise.all(workers);
      return results;
  }
  function calculateHashSize(imageHeight) {
      const baseSize = Math.max(8, Math.floor(Math.sqrt(imageHeight) / 4));
      return Math.min(32, baseSize);
  }
  /**
   * Reads the similarity settings from the filter. A threshold of 0 is a valid
   * choice (group everything), so only a missing, blank or malformed value
   * (e.g. `0junk`) falls back to the default. The image height must be positive.
   */
  function parseSimilaritySettings(filter) {
      const thresholdText = (filter.similarityThreshold ?? '').trim();
      // Number() rejects trailing junk that parseFloat would ignore ('0junk' -> 0).
      const threshold = thresholdText === '' ? NaN : Number(thresholdText);
      const height = parseFloat(filter.imageHeight ?? '');
      return {
          similarityThreshold: Number.isFinite(threshold) ? threshold : 0.9,
          imageHeight: height > 0 ? height : 100,
      };
  }
  async function filterSimilar(core, mediaItems, filter) {
      const maxConcurrentFetches = 50;
      const { similarityThreshold, imageHeight } = parseSimilaritySettings(filter);
      const hashSize = calculateHashSize(imageHeight);
      // Expired or missing thumbs cause HTTP 400 errors that abort the similarity run.
      const itemsWithThumbs = mediaItems.filter((item) => !!item.thumb);
      const skippedCount = mediaItems.length - itemsWithThumbs.length;
      if (skippedCount > 0) {
          log(`Skipped ${skippedCount} items with no thumbnail`);
      }
      log('Fetching images');
      const itemsWithBlobs = await fetchImageBlobs(itemsWithThumbs, maxConcurrentFetches, imageHeight, core);
      if (!core.isProcessRunning)
          return [];
      log('Generating image hashes');
      const itemsWithHashes = await processBatch(itemsWithBlobs, async (item) => {
          if (!core.isProcessRunning)
              return null;
          const hash = await generateImageHash(hashSize, item.blob, core);
          return hash !== null ? { ...item, hash } : null;
      }, 50, core);
      if (!core.isProcessRunning)
          return [];
      log('Grouping similar images');
      const groups = await groupSimilarImages(itemsWithHashes, similarityThreshold, hashSize, core);
      const flattenedGroups = groups.flat();
      log(`Found ${flattenedGroups.length} similar items across ${groups.length} groups`);
      return flattenedGroups;
  }

  /**
   * Date parser utility inspired by exiftool's approach.
   *
   * Extracts date/time from filenames using a sequential digit extraction algorithm:
   * 1. First 4 consecutive digits → Year (YYYY)
   * 2. Next 2 digits → Month (MM)
   * 3. Next 2 digits → Day (DD)
   * 4. Next 2 digits → Hour (HH) [optional]
   * 5. Next 2 digits → Minute (MM) [optional]
   * 6. Next 2 digits → Second (SS) [optional]
   *
   * This is separator-agnostic, meaning any non-digit characters between
   * numbers are ignored (e.g., "2023-05-15", "20230515", "2023_05_15" all work).
   *
   * A time counts only next to the date: a later one can be when the file was printed or exported.
   */
  function extractDigitSequences(str) {
      const sequences = [];
      const regex = /\d+/g;
      let match;
      while ((match = regex.exec(str)) !== null) {
          sequences.push({ value: match[0], index: match.index });
      }
      return sequences;
  }
  function isValidDate(year, month, day, hour, minute, second) {
      if (year < 1900 || year > 2100)
          return false;
      if (month < 1 || month > 12)
          return false;
      if (day < 1 || day > 31)
          return false;
      if (hour < 0 || hour > 23)
          return false;
      if (minute < 0 || minute > 59)
          return false;
      if (second < 0 || second > 59)
          return false;
      // Checked in UTC: this browser's summer time must not reject a time that exists elsewhere.
      const date = new Date(Date.UTC(year, month - 1, day));
      return date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  }
  /**
   * Parse a date from a filename using exiftool's sequential digit extraction approach.
   *
   * The algorithm:
   * 1. Extract all digit sequences from the filename
   * 2. Find a 4-digit sequence that could be a valid year (1900-2100)
   * 3. Look for subsequent 2-digit sequences for month, day, hour, minute, second
   * 4. Validate the resulting date
   *
   * @param filename - The filename to parse (can include path and extension)
   * @returns ParsedDate object if a valid date was found, null otherwise
   */
  function parseDateFromFilename(filename) {
      // A copy number, e.g. "(12)" in "2023-05-15 14.30 (12).jpg", is not part of the time.
      const baseName = normalizeDatesAndTimes(filename.normalize('NFC').replace(/^.*[\\/]/, '').replace(/(?:\s*\(\d{1,3}\))+(?=\.[^.]*$|$)/, ''));
      const sequences = extractDigitSequences(baseName);
      if (sequences.length === 0)
          return null;
      for (let startIdx = 0; startIdx < sequences.length; startIdx++) {
          const result = tryParseDateWithTime(baseName, sequences[startIdx].index) ?? tryParseFromSequence(baseName, sequences, startIdx);
          if (result)
              return result;
      }
      return null;
  }
  const MONTH_NAMES = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const MONTH_NAME = '(?<monthName>jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';
  const YEAR = '(?<year>(?:19|20)\\d{2})';
  const DATE_ORDERS = [
      // 2023-05-15, 20230515, 2023 05 15: needs no rewriting
      /(?<!\d)(?:19|20)\d{2}[._\s-]{0,3}(?:0[1-9]|1[0-2])[._\s-]{0,3}(?:0[1-9]|[12]\d|3[01])/,
      // 2023-May-15, but not "2023 May 15, 2024"
      new RegExp(`(?<!\\d)${YEAR}[\\s_.-]${MONTH_NAME}[\\s_.-](?<day>\\d{1,2})(?!\\d)(?!,?\\s+(?:19|20)\\d{2})`, 'i'),
      // May 15 2023
      new RegExp(`(?<![A-Za-z])${MONTH_NAME}[\\s_.-]+(?<day>\\d{1,2})[\\s_.,-]+${YEAR}(?!\\d)`, 'i'),
      // 15 May 2023
      new RegExp(`(?<!\\d)(?<day>\\d{1,2})[\\s_.-]+${MONTH_NAME}[\\s_.,-]+${YEAR}(?!\\d)`, 'i'),
      // 15-05-2023, also with a time in the same style: 15-05-2023-14-30-22. Not "01-02" in front of "2023-05-15".
      /(?<telegramMark>(?<=_\d{1,9})@)?(?<!\d)(?<first>\d{2})(?<separator>[._-])(?<second>\d{2})\k<separator>(?<year>(?:19|20)\d{2})(?!\d)(?!\k<separator>\d(?!\d\k<separator>\d{2}\k<separator>\d{2}(?!\d)))/,
  ];
  /** "1920x1080", "10x15cm", but not "22 x265" */
  const IMAGE_SIZE = /(?<!\d)\d{2,5}(?:[x\u00d7]|\s[x\u00d7]\s)\d{2,5}(?!\d)/gi;
  const EAST_ASIAN_DATE = /(?<!\d)(\d{4})\s?[\u5e74\ub144]\s?(\d{1,2})\s?[\u6708\uc6d4]\s?(\d{1,2})\s?[\u65e5\uc77c]/;
  const EAST_ASIAN_TIME = /(?<!\d)(\d{1,2})\s?[\uc2dc\u6642\u65f6\u70b9]\s?(\d{1,2})\s?[\ubd84\u5206](?:\s?(\d{1,2})\s?[\ucd08\u79d2])?/;
  /** Korean, Japanese and Chinese put AM/PM before the time. */
  const LEADING_HALF_OF_DAY = /(\uc624\uc804|\u5348\u524d|\u4e0a\u5348|\uc624\ud6c4|\u5348\u5f8c|\u4e0b\u5348)[\s_]*(\d{1,2}(?:[.:_\s-]\d{2}){1,2})(?!\d)/;
  const MORNING_WORDS = ['\uc624\uc804', '\u5348\u524d', '\u4e0a\u5348'];
  function padded(value) {
      return String(value).padStart(2, '0');
  }
  /** Rewrites the first date in the name as "2021-10-29" if it is in another order. Later dates stay as they are. */
  function normalizeFirstDate(name) {
      const matches = DATE_ORDERS.map((pattern) => pattern.exec(name)).filter((match) => match !== null);
      if (matches.length === 0)
          return name;
      const match = matches.reduce((earliest, candidate) => (candidate.index < earliest.index ? candidate : earliest));
      if (!match.groups)
          return name;
      const { year, monthName, day, first, second, telegramMark } = match.groups;
      let isoDate;
      if (monthName) {
          isoDate = `${year}-${padded(MONTH_NAMES.indexOf(monthName.slice(0, 3).toLowerCase()) + 1)}-${padded(day)}`;
      }
      else if (telegramMark || Number(first) > 12 || first === second) {
          // Telegram writes "photo_2@29-10-2021_09-30-00.jpg", always with the day first.
          isoDate = `${year}-${second}-${first}`;
      }
      else if (Number(second) > 12) {
          isoDate = `${year}-${first}-${second}`;
      }
      else {
          // Day or month first? A guess could write a wrong date, so this name has no date.
          return '';
      }
      return `${name.slice(0, match.index)}${telegramMark ?? ''}${isoDate}${name.slice(match.index + match[0].length)}`;
  }
  function normalizeDatesAndTimes(baseName) {
      const name = baseName
          // A long word, so that numbers after the size are not read as a time next to the date.
          .replace(IMAGE_SIZE, 'imagesize')
          .replace(EAST_ASIAN_DATE, (_match, year, month, day) => `${year}-${padded(month)}-${padded(day)} `)
          .replace(EAST_ASIAN_TIME, (_match, ...time) => time.slice(0, 3).filter((part) => part !== undefined).map(padded).join('-'))
          .replace(LEADING_HALF_OF_DAY, (_match, word, time) => `${time} ${MORNING_WORDS.includes(word) ? 'AM' : 'PM'}`);
      return normalizeFirstDate(name);
  }
  // Up to two short words may connect date and time: "at", "um", "alle", "a las". "printed at" may not.
  const DATE_AND_SEPARATOR = /(\d{4})[._-]?(\d{2})[._-]?(\d{2})(?:[\s_.,-]+(?:[\p{L}\p{M}()]{1,5}[\s_.,]+){1,2}|[\s_.,-]+|(T))?/iuy;
  // Another separator before the seconds only if no number follows: in "14-30_05-10-2021" the 05 is not a second.
  const SEPARATED_TIME = /(?<hour>\d{1,2})(?<separator>[.:_\s-])(?<minute>[0-5]\d)(?:(?:\k<separator>|[.:_-](?=\d{2}(?![.:_-]?\d)))(?<second>[0-5]\d))?(?!\d)/y;
  const COMPACT_TIME = /(?<hour>\d{2})(?<minute>[0-5]\d)(?<second>[0-5]\d)(?:\d{3})?(?!\d)/y;
  const COMPACT_HOUR_AND_MINUTE = /(?<hour>\d{2})(?<minute>[0-5]\d)(?!\d)/y;
  const HOUR_ONLY = /(?<hour>\d{1,2})(?!\d)/y;
  const TWELVE_HOUR_MARK = /[\s_]*([AP])(?:\.\s?)?M(?![A-Za-z])/iy;
  /** "+0900"; a minus is only read after a "T" time, because "-0042" can be a counter. */
  const UTC_OFFSET = /(?:[.,]\d{1,9})?\s?([+-])(0\d|1[0-4]):?(00|30|45)(?![\dA-Za-z])/y;
  const UTC_MARK = /(?:[.,]\d{1,9})?Z(?![A-Za-z0-9])/iy;
  function matchAt(pattern, text, index) {
      pattern.lastIndex = index;
      return pattern.exec(text);
  }
  /**
   * Reads a date at `startIndex` with a time directly after it, e.g. "2023-05-15 at 2.30.22 PM",
   * "20230515_143022123" or "2023-05-15T14-30-22Z". Returns null if there is no such time.
   */
  function tryParseDateWithTime(baseName, startIndex) {
      const dateMatch = matchAt(DATE_AND_SEPARATOR, baseName, startIndex);
      if (!dateMatch)
          return null;
      const timeIndex = startIndex + dateMatch[0].length;
      const hasDateTimeMark = dateMatch[4] !== undefined;
      for (const timePattern of [SEPARATED_TIME, COMPACT_TIME, COMPACT_HOUR_AND_MINUTE, HOUR_ONLY]) {
          const timeMatch = matchAt(timePattern, baseName, timeIndex);
          if (!timeMatch?.groups)
              continue;
          const time = timeMatch.groups;
          const timeEnd = timeIndex + timeMatch[0].length;
          const halfOfDayMatch = matchAt(TWELVE_HOUR_MARK, baseName, timeEnd);
          const halfOfDay = halfOfDayMatch?.[1].toUpperCase();
          const isUtc = matchAt(UTC_MARK, baseName, timeEnd) !== null;
          // "0042" in IMG_20230515_0042 is a counter and a lone number can be anything: these need a mark.
          if (timePattern === COMPACT_HOUR_AND_MINUTE && !hasDateTimeMark && !isUtc && !halfOfDay)
              continue;
          if ((timePattern === HOUR_ONLY || time.hour?.length === 1) && !halfOfDay)
              continue;
          const offsetMatch = matchAt(UTC_OFFSET, baseName, timeEnd + (halfOfDayMatch?.[0].length ?? 0));
          const hasOffset = offsetMatch !== null && (offsetMatch[1] === '+' || hasDateTimeMark);
          // Numbers with only spaces between them can be unrelated: "12 15", "pages 12 15 20".
          const isAfterWord = !hasDateTimeMark && /\p{L}/u.test(dateMatch[0]);
          if (time.separator?.trim() === '' && (time.second === undefined || isAfterWord) && !halfOfDay && !hasOffset)
              continue;
          let hour = Number(time.hour);
          // Some phones add AM/PM to a 24-hour time; "14.30 PM" stays 14.30.
          if (halfOfDay && hour >= 1 && hour <= 12)
              hour = (hour % 12) + (halfOfDay === 'P' ? 12 : 0);
          const [year, month, day] = dateMatch.slice(1, 4).map(Number);
          const minute = Number(time.minute ?? 0);
          const second = Number(time.second ?? 0);
          if (!isValidDate(year, month, day, hour, minute, second))
              continue;
          const timestamp = new Date(year, month - 1, day, hour, minute, second).getTime();
          const utcOffset = hasOffset ? (offsetMatch[1] === '-' ? -1 : 1) * (Number(offsetMatch[2]) * 60 + Number(offsetMatch[3])) * 60_000 : 0;
          return { timestamp, year, month, day, hour, minute, second, ...(isUtc ? { isUtc } : {}), ...(hasOffset ? { utcOffset } : {}) };
      }
      return null;
  }
  /** The text between a number and the one before it. */
  function gapBefore(baseName, sequences, sequenceIdx) {
      const previous = sequences[sequenceIdx - 1];
      return baseName.slice(previous.index + previous.value.length, sequences[sequenceIdx].index);
  }
  /** Symbols and short words such as "T", "um" or "a la(s)" connect a date and a time; "printed at" does not. */
  const DATE_TIME_CONNECTOR = /^[^\p{L}]*(?:[\p{L}\p{M}]{1,5}(?![\p{L}\p{M}])[^\p{L}]*){0,3}$/u;
  /** Separators inside a time, also "h" and "m". */
  const MAX_GAP_IN_TIME = 2;
  function tryParseFromSequence(baseName, sequences, startIdx) {
      const firstSeq = sequences[startIdx];
      // Case 1: First sequence is exactly 4 digits (year)
      if (firstSeq.value.length === 4) {
          return tryParseWithSeparateComponents(baseName, sequences, startIdx);
      }
      // Case 2: First sequence is 8 digits (YYYYMMDD) - look for separate time sequence
      if (firstSeq.value.length === 8) {
          const dateResult = tryParseConcatenatedFormat(firstSeq.value);
          if (dateResult && startIdx + 1 < sequences.length) {
              const nextSeq = sequences[startIdx + 1];
              // HHMMSS, or HHMMSS plus milliseconds as in PXL_20230515_143022123.jpg
              if ((nextSeq.value.length === 6 || nextSeq.value.length === 9) && DATE_TIME_CONNECTOR.test(gapBefore(baseName, sequences, startIdx + 1))) {
                  const timeResult = tryParseTimeSequence(nextSeq.value);
                  if (timeResult) {
                      const fullDate = new Date(dateResult.year, dateResult.month - 1, dateResult.day, timeResult.hour, timeResult.minute, timeResult.second);
                      return {
                          ...dateResult,
                          hour: timeResult.hour,
                          minute: timeResult.minute,
                          second: timeResult.second,
                          timestamp: fullDate.getTime(),
                      };
                  }
              }
          }
          return dateResult;
      }
      // Case 3: First sequence is 14 digits (YYYYMMDDHHMMSS)
      if (firstSeq.value.length === 14) {
          return tryParseConcatenatedFormat(firstSeq.value);
      }
      // Case 4: First sequence is more than 8 but less than 14 digits
      if (firstSeq.value.length > 8 && firstSeq.value.length < 14) {
          return tryParseConcatenatedFormat(firstSeq.value);
      }
      return null;
  }
  function tryParseTimeSequence(digits) {
      const hour = parseInt(digits.substring(0, 2), 10);
      const minute = parseInt(digits.substring(2, 4), 10);
      const second = parseInt(digits.substring(4, 6), 10);
      if (hour < 0 || hour > 23)
          return null;
      if (minute < 0 || minute > 59)
          return null;
      if (second < 0 || second > 59)
          return null;
      return { hour, minute, second };
  }
  /**
   * Parse date when digits are in a single concatenated sequence.
   * Handles formats like: 20230515, 20230515143022
   */
  function tryParseConcatenatedFormat(digits) {
      if (digits.length < 8)
          return null;
      const year = parseInt(digits.substring(0, 4), 10);
      const month = parseInt(digits.substring(4, 6), 10);
      const day = parseInt(digits.substring(6, 8), 10);
      let hour = 0;
      let minute = 0;
      let second = 0;
      if (digits.length >= 10) {
          hour = parseInt(digits.substring(8, 10), 10);
      }
      if (digits.length >= 12) {
          minute = parseInt(digits.substring(10, 12), 10);
      }
      if (digits.length >= 14) {
          second = parseInt(digits.substring(12, 14), 10);
      }
      if (!isValidDate(year, month, day, hour, minute, second)) {
          return null;
      }
      const date = new Date(year, month - 1, day, hour, minute, second);
      return {
          timestamp: date.getTime(),
          year,
          month,
          day,
          hour,
          minute,
          second,
      };
  }
  /**
   * Parse date when components are separated (e.g., 2023-05-15-14-30-22).
   */
  function tryParseWithSeparateComponents(baseName, sequences, yearIdx) {
      if (yearIdx >= sequences.length)
          return null;
      const yearSeq = sequences[yearIdx];
      if (yearSeq.value.length !== 4)
          return null;
      const year = parseInt(yearSeq.value, 10);
      if (year < 1900 || year > 2100)
          return null;
      let month = 1;
      let day = 1;
      let hour = 0;
      let minute = 0;
      let second = 0;
      let foundMonth = false;
      let foundDay = false;
      let foundHour = false;
      let foundMinute = false;
      let seqIdx = yearIdx + 1;
      if (seqIdx < sequences.length) {
          const monthVal = extractTwoDigitValue(sequences[seqIdx].value);
          if (monthVal !== null && monthVal >= 1 && monthVal <= 12) {
              month = monthVal;
              foundMonth = true;
              seqIdx++;
          }
      }
      if (foundMonth && seqIdx < sequences.length) {
          const dayVal = extractTwoDigitValue(sequences[seqIdx].value);
          if (dayVal !== null && dayVal >= 1 && dayVal <= 31) {
              day = dayVal;
              foundDay = true;
              seqIdx++;
          }
      }
      const gapAfterDate = foundDay && seqIdx < sequences.length ? gapBefore(baseName, sequences, seqIdx) : '';
      const isTimeNext = foundDay && seqIdx < sequences.length && DATE_TIME_CONNECTOR.test(gapAfterDate);
      const compactTime = isTimeNext && [6, 9].includes(sequences[seqIdx].value.length) ? tryParseTimeSequence(sequences[seqIdx].value) : null;
      if (compactTime)
          ({ hour, minute, second } = compactTime);
      if (isTimeNext && sequences[seqIdx].value.length === 2) {
          const hourVal = extractTwoDigitValue(sequences[seqIdx].value);
          if (hourVal !== null && hourVal >= 0 && hourVal <= 23) {
              hour = hourVal;
              foundHour = true;
              seqIdx++;
          }
      }
      if (foundHour && seqIdx < sequences.length && sequences[seqIdx].value.length === 2 && gapBefore(baseName, sequences, seqIdx).length <= MAX_GAP_IN_TIME) {
          const minuteVal = extractTwoDigitValue(sequences[seqIdx].value);
          if (minuteVal !== null && minuteVal >= 0 && minuteVal <= 59) {
              minute = minuteVal;
              foundMinute = true;
              seqIdx++;
          }
      }
      // After a word, a lone number is no hour: "2023-05-15 beach 12".
      if (foundHour && !foundMinute && /\p{L}/u.test(gapAfterDate))
          hour = 0;
      if (foundMinute && seqIdx < sequences.length && sequences[seqIdx].value.length === 2 && gapBefore(baseName, sequences, seqIdx).length <= MAX_GAP_IN_TIME) {
          const secondVal = extractTwoDigitValue(sequences[seqIdx].value);
          if (secondVal !== null && secondVal >= 0 && secondVal <= 59) {
              second = secondVal;
          }
      }
      if (!foundMonth || !foundDay)
          return null;
      if (!isValidDate(year, month, day, hour, minute, second)) {
          return null;
      }
      const date = new Date(year, month - 1, day, hour, minute, second);
      return {
          timestamp: date.getTime(),
          year,
          month,
          day,
          hour,
          minute,
          second,
      };
  }
  function extractTwoDigitValue(seq) {
      if (seq.length < 2)
          return null;
      const val = parseInt(seq.substring(0, 2), 10);
      return isNaN(val) ? null : val;
  }
  function formatParsedDate(parsed) {
      const pad = (n) => n.toString().padStart(2, '0');
      return `${parsed.year}-${pad(parsed.month)}-${pad(parsed.day)} ${pad(parsed.hour)}:${pad(parsed.minute)}:${pad(parsed.second)}`;
  }

  function newBisectionStats() {
      return { applied: 0, rejected: 0, notIsolated: 0 };
  }
  function errorMessage(error) {
      return error instanceof Error ? error.message : String(error);
  }
  /**
   * A media-info response must cover every requested key. An item with no
   * info would keep `takesUpSpace`, `isOriginalQuality` and `size` unset, and
   * filters would decide about it blind.
   */
  function assertCoversKeys(info, requestedKeys, name) {
      const returned = new Set(info.map((entry) => entry?.mediaKey));
      const missing = requestedKeys.filter((key) => !returned.has(key));
      if (missing.length > 0) {
          console.error(`[GPTK] ${name} returned no info for:`, missing);
          throw new Error(`${name} returned no info for ${missing.length} of ${requestedKeys.length} items`);
      }
  }
  /** `fn.bind()` renames the function to `bound fn`; logs should show the plain name. */
  function methodName(fn) {
      return fn.name.replace(/^bound /, '') || 'request';
  }
  class ApiUtils {
      constructor(core, settings, runId) {
          /**
           * Items a write action could not apply during this task (rejected by
           * Google, or a batch that kept failing after retries). A new ApiUtils is
           * created for every task, so this starts empty each run.
           */
          this.failedItems = [];
          /**
           * Items a write action did not apply because the task was stopped first
           * (never sent, or not retried). Reported separately from failedItems.
           */
          this.notProcessedItems = [];
          /** Number of items write actions applied during this task. */
          this.appliedCount = 0;
          this.core = core;
          this.runId = runId;
          // A task's requests stop retrying once the task is stopped. The shared
          // console/UI instance (no runId) keeps the old behavior.
          this.api = new Api(runId === undefined ? {} : { isTaskActive: () => this.isActive() });
          const resolvedSettings = settings ?? apiSettingsDefault;
          this.maxConcurrentSingleApiReq = Math.floor(Number(resolvedSettings.maxConcurrentSingleApiReq));
          this.maxConcurrentBatchApiReq = Math.floor(Number(resolvedSettings.maxConcurrentBatchApiReq));
          this.operationSize = Math.floor(Number(resolvedSettings.operationSize));
          this.lockedFolderOpSize = Math.floor(Number(resolvedSettings.lockedFolderOpSize));
          this.infoSize = Math.floor(Number(resolvedSettings.infoSize));
      }
      /**
       * True while the task this instance belongs to may keep sending requests.
       * An instance made for a task run stops as soon as that run is stopped or
       * replaced by a newer one, even if the newer one is running.
       */
      isActive() {
          return this.runId === undefined ? this.core.isProcessRunning : this.core.isRunActive(this.runId);
      }
      downloadTextFile(fileName, content, type) {
          const blob = new Blob([content], { type });
          const url = URL.createObjectURL(blob);
          const downloadLink = document.createElement('a');
          downloadLink.href = url;
          downloadLink.download = fileName;
          downloadLink.style.display = 'none';
          document.body.appendChild(downloadLink);
          downloadLink.click();
          downloadLink.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 0);
      }
      toCsvValue(value) {
          if (value === undefined || value === null)
              return '';
          if (value instanceof Date)
              return value.toISOString();
          let text;
          if (typeof value === 'object') {
              text = JSON.stringify(value) ?? '';
          }
          else if (typeof value === 'string') {
              text = value;
          }
          else if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
              text = value.toString();
          }
          else if (typeof value === 'symbol') {
              text = value.description ?? '';
          }
          else {
              text = '';
          }
          return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
      }
      /**
       * Runs `worker` over `chunks`, at most `maxConcurrent` at a time.
       * Stops scheduling when the task is cancelled. If a worker throws, no new
       * chunks are started, the running ones are awaited, and the first error is
       * rethrown.
       *
       * @returns The chunks that were never started because the task was stopped.
       */
      async runChunks(chunks, maxConcurrent, worker) {
          const pool = new Set();
          let failure;
          let started = 0;
          for (const chunk of chunks) {
              if (!this.isActive() || failure)
                  break;
              while (pool.size >= maxConcurrent) {
                  await Promise.race(pool);
              }
              if (!this.isActive() || failure)
                  break;
              started++;
              const promise = worker(chunk)
                  .catch((error) => {
                  failure ??= { error };
              })
                  .finally(() => {
                  pool.delete(promise);
              });
              pool.add(promise);
          }
          await Promise.all(pool);
          if (failure)
              throw failure.error;
          return chunks.slice(started);
      }
      /**
       * Sends `chunk` to a write RPC. If Google rejects the batch, splits it in
       * half and retries each half, down to single items, so one rejected item
       * (e.g. one the user doesn't own) doesn't take the rest of the batch with
       * it. Transport failures that survived makeApiRequest's retries are not
       * split: the whole chunk is reported as failed.
       *
       * Splitting a batch where every item is rejected costs about two requests
       * per item. When that happens (the target album is gone, say), `stats`
       * stops further splitting once {@link MAX_REJECTIONS_WITHOUT_SUCCESS}
       * single items were rejected and none got through. `stats` is shared by
       * the whole operation, so the cap applies once, not once per chunk; after
       * it, a rejected batch is reported as failed without being split.
       *
       * The task is checked before every request, including each half of a
       * split, so a stopped task sends no more writes. Items it didn't get to
       * are returned as `notProcessed`; items already applied stay applied.
       */
      async applyWithBisection(apiMethod, chunk, args, results, stats, isSplit = false) {
          if (!this.isActive())
              return { failed: [], notProcessed: chunk };
          try {
              const result = await apiMethod.call(this.api, chunk, ...args);
              // Write RPCs may answer with a null payload on success; only a thrown
              // error counts as a failure. Array results are kept for callers that
              // count them (copyDescriptionFromOther).
              if (Array.isArray(result))
                  results.push(...result);
              if (isSplit)
                  stats.applied += chunk.length;
              this.appliedCount += chunk.length;
              return { failed: [], notProcessed: [] };
          }
          catch (error) {
              if (error instanceof TaskStoppedError)
                  return { failed: [], notProcessed: chunk };
              if (chunk.length === 1 && isApiRejection(error))
                  stats.rejected++;
              if (chunk.length === 1 || !isApiRejection(error)) {
                  return { failed: chunk, notProcessed: [], error };
              }
              if (stats.applied === 0 && stats.rejected >= ApiUtils.MAX_REJECTIONS_WITHOUT_SUCCESS) {
                  stats.notIsolated += chunk.length;
                  return { failed: chunk, notProcessed: [], error };
              }
              const middle = Math.ceil(chunk.length / 2);
              const left = await this.applyWithBisection(apiMethod, chunk.slice(0, middle), args, results, stats, true);
              const right = await this.applyWithBisection(apiMethod, chunk.slice(middle), args, results, stats, true);
              return {
                  failed: [...left.failed, ...right.failed],
                  notProcessed: [...left.notProcessed, ...right.notProcessed],
                  error: left.error ?? right.error ?? error,
              };
          }
      }
      /** Logs once per operation that the rejection cap stopped splitting. */
      reportBisectionCap(name, stats) {
          if (stats.notIsolated === 0)
              return;
          log(`${name}: stopped isolating rejected items after ${ApiUtils.MAX_REJECTIONS_WITHOUT_SUCCESS} consecutive rejections; ` +
              `${stats.notIsolated} items in rejected batches were not attempted one by one and are counted as failed`, 'error');
      }
      recordOutcome(name, chunk, outcome) {
          const { failed, notProcessed, error } = outcome;
          this.notProcessedItems.push(...notProcessed);
          if (failed.length === 0)
              return;
          this.failedItems.push(...failed);
          const reason = errorMessage(error);
          if (chunk.length === 1) {
              log(`${name} failed: ${reason}`, 'error');
          }
          else if (isApiRejection(error)) {
              log(`${name}: ${failed.length} of ${chunk.length} items were rejected (${reason})`, 'error');
          }
          else {
              log(`${name} failed for ${failed.length} items: ${reason}`, 'error');
          }
          console.error(`[GPTK] ${name} could not process:`, failed);
      }
      /**
       * Runs a write RPC over `itemsArray` in chunks of `operationSize`.
       * Rejected items are isolated (see applyWithBisection) and added to
       * {@link failedItems}; the rest of the items are still applied.
       */
      async executeWithConcurrency(apiMethod, operationSize, itemsArray, ...args) {
          const name = methodName(apiMethod);
          const results = [];
          const chunkedItems = splitArrayIntoChunks(itemsArray, operationSize);
          const maxConcurrentApiReq = operationSize === 1 ? this.maxConcurrentSingleApiReq : this.maxConcurrentBatchApiReq;
          const stats = newBisectionStats();
          let processed = 0;
          const notStarted = await this.runChunks(chunkedItems, maxConcurrentApiReq, async (chunk) => {
              if (operationSize !== 1)
                  log(`Processing ${chunk.length} items`);
              const outcome = await this.applyWithBisection(apiMethod, chunk, args, results, stats);
              this.recordOutcome(name, chunk, outcome);
              processed += chunk.length;
              if (operationSize === 1 && processed % 100 === 0) {
                  log(`Processed ${processed} items`);
              }
          });
          for (const chunk of notStarted)
              this.notProcessedItems.push(...chunk);
          this.reportBisectionCap(name, stats);
          return results;
      }
      /**
       * Runs a read RPC over `itemsArray` in chunks of `operationSize`.
       * Any failed chunk aborts the whole read: carrying on with part of the
       * data missing would let filters act on items they know nothing about.
       * A read cut short by Stop throws {@link TaskStoppedError} for the same
       * reason.
       */
      async fetchWithConcurrency(apiMethod, operationSize, itemsArray, ...args) {
          return await this.fetchChunks(apiMethod, operationSize, itemsArray, args);
      }
      /** {@link fetchWithConcurrency}, plus an optional check of each chunk's result. */
      async fetchChunks(apiMethod, operationSize, itemsArray, args, validate) {
          const name = methodName(apiMethod);
          const results = [];
          const chunkedItems = splitArrayIntoChunks(itemsArray, operationSize);
          const notStarted = await this.runChunks(chunkedItems, this.maxConcurrentBatchApiReq, async (chunk) => {
              if (operationSize !== 1)
                  log(`Processing ${chunk.length} items`);
              let result;
              try {
                  result = await apiMethod.call(this.api, chunk, ...args);
              }
              catch (error) {
                  throw new Error(`${name} failed for a batch of ${chunk.length} items: ${errorMessage(error)}`);
              }
              if (!Array.isArray(result)) {
                  throw new Error(`${name} returned no data for a batch of ${chunk.length} items`);
              }
              validate?.(result, chunk, name);
              results.push(...result);
          });
          if (notStarted.length > 0) {
              throw new TaskStoppedError(`${name} was stopped before all items were read`);
          }
          return results;
      }
      /**
       * Reads every page of a paginated source. A page that fails (after
       * makeApiRequest's retries) aborts the read: a partial list must not be
       * mistaken for a complete one, e.g. an exclusion list that came back short.
       */
      async getAllItems(apiMethod, ...args) {
          return this.readPages(apiMethod, args);
      }
      async readPages(apiMethod, args, { allowEmptyLastPage = false } = {}) {
          const items = [];
          const seen = new Set();
          let nextPageId;
          do {
              if (!this.isActive())
                  return items;
              try {
                  const page = await apiMethod.call(this.api, ...args, nextPageId);
                  if (allowEmptyLastPage && page && !page.nextPageId && !page.items?.length)
                      break;
                  nextPageId = getNextPageId(page, nextPageId, seen);
                  if (page?.items && page.items.length > 0) {
                      log(`Found ${page.items.length} items`);
                      items.push(...page.items);
                  }
              }
              catch (error) {
                  log(`Error fetching page from ${methodName(apiMethod)}: ${errorMessage(error)}`, 'error');
                  throw error;
              }
          } while (nextPageId);
          return items;
      }
      async getAllAlbums() {
          // The album directory can end with an empty page. Keep stricter checks
          // for media lists used to decide which items to exclude from an action.
          return this.readPages(this.api.getAlbums.bind(this.api), [], { allowEmptyLastPage: true });
      }
      async getAllSharedLinks() {
          return await this.getAllItems(this.api.getSharedLinks.bind(this.api));
      }
      async getAllMediaInSharedLink(sharedLinkId) {
          return await this.getAllMediaInAlbum(sharedLinkId);
      }
      async getAllMediaInAlbum(albumMediaKey) {
          // An empty album still has a key and an item count of 0. Reading any other answer
          // without items as an empty album would exclude nothing, and the action would hit its items.
          const getAlbumPage = async (mediaKey, pageId) => {
              const page = await this.api.getAlbumPage(mediaKey, pageId);
              if (!pageId && !page?.nextPageId && !page?.items?.length && (!page?.mediaKey || page.itemCount)) {
                  throw new Error('Google returned no data for an album');
              }
              return page;
          };
          return await this.getAllItems(getAlbumPage, albumMediaKey);
      }
      async getAllMediaInAlbumWithContext(albumMediaKey) {
          const items = [];
          let title;
          const seen = new Set();
          let nextPageId = null;
          do {
              if (!this.isActive())
                  return { title, items };
              try {
                  const page = await this.api.getAlbumPage(albumMediaKey, nextPageId);
                  nextPageId = getNextPageId(page, nextPageId, seen) ?? null;
                  title ??= page?.title;
                  if (page?.items && page.items.length > 0) {
                      log(`Found ${page.items.length} items`);
                      items.push(...page.items);
                  }
              }
              catch (error) {
                  log(`Error fetching album page: ${errorMessage(error)}`, 'error');
                  throw error;
              }
          } while (nextPageId);
          return { title, items };
      }
      async getAllTrashItems() {
          return await this.getAllItems(this.api.getTrashItems.bind(this.api));
      }
      async getAllFavoriteItems() {
          return await this.getAllItems(this.api.getFavoriteItems.bind(this.api));
      }
      async getAllSearchItems(searchQuery) {
          return await this.getAllItems(this.api.search.bind(this.api), searchQuery);
      }
      async getAllLockedFolderItems() {
          return await this.getAllItems(this.api.getLockedFolderItems.bind(this.api));
      }
      async moveToLockedFolder(mediaItems) {
          log(`Moving ${mediaItems.length} items to locked folder`);
          const dedupKeyArray = mediaItems.map((item) => item.dedupKey);
          await this.executeWithConcurrency(this.api.moveToLockedFolder.bind(this.api), this.lockedFolderOpSize, dedupKeyArray);
      }
      async removeFromLockedFolder(mediaItems) {
          log(`Moving ${mediaItems.length} items out of locked folder`);
          const dedupKeyArray = mediaItems.map((item) => item.dedupKey);
          await this.executeWithConcurrency(this.api.removeFromLockedFolder.bind(this.api), this.lockedFolderOpSize, dedupKeyArray);
      }
      async moveToTrash(mediaItems) {
          log(`Moving ${mediaItems.length} items to trash`);
          const dedupKeyArray = mediaItems.map((item) => item.dedupKey);
          await this.executeWithConcurrency(this.api.moveItemsToTrash.bind(this.api), this.operationSize, dedupKeyArray);
      }
      async restoreFromTrash(trashItems) {
          log(`Restoring ${trashItems.length} items from trash`);
          const dedupKeyArray = trashItems.map((item) => item.dedupKey);
          await this.executeWithConcurrency(this.api.restoreFromTrash.bind(this.api), this.operationSize, dedupKeyArray);
      }
      /**
       * Removes items from their album(s) without trashing them.
       *
       * Only valid for items fetched via the Albums source: their album-scoped
       * `mediaKey` (from getAlbumPage) is the key the removal RPCs expect — not
       * the library dedupKey. Items are grouped by source album and routed to the
       * shared- or regular-album RPC, then sent in configured batches.
       *
       * @param mediaItems - The album items to remove.
       */
      async removeFromAlbum(mediaItems) {
          log(`Removing ${mediaItems.length} items from album`);
          const itemsByAlbum = new Map();
          for (const item of mediaItems) {
              const albumKey = item.sourceAlbumMediaKey ?? '';
              const group = itemsByAlbum.get(albumKey);
              if (group)
                  group.push(item);
              else
                  itemsByAlbum.set(albumKey, [item]);
          }
          for (const [albumMediaKey, items] of itemsByAlbum) {
              const itemMediaKeys = items.map((item) => item.mediaKey);
              if (items[0]?.sourceAlbumIsShared) {
                  // Shared albums use a different RPC that also needs the album key.
                  const removeFromShared = (chunk) => this.api.removeItemsFromSharedAlbum(albumMediaKey, chunk);
                  await this.executeWithConcurrency(removeFromShared, this.operationSize, itemMediaKeys);
              }
              else {
                  await this.executeWithConcurrency(this.api.removeItemsFromAlbum.bind(this.api), this.operationSize, itemMediaKeys);
              }
          }
      }
      async sendToArchive(mediaItems) {
          log(`Sending ${mediaItems.length} items to archive`);
          const filtered = mediaItems.filter((item) => item?.isArchived !== true);
          if (filtered.length === 0) {
              log('All target items are already archived');
              return;
          }
          const dedupKeyArray = filtered.map((item) => item.dedupKey);
          await this.executeWithConcurrency(this.api.setArchive.bind(this.api), this.operationSize, dedupKeyArray, true);
      }
      async unArchive(mediaItems) {
          log(`Removing ${mediaItems.length} items from archive`);
          const filtered = mediaItems.filter((item) => item?.isArchived !== false);
          if (filtered.length === 0) {
              log('All target items are not archived');
              return;
          }
          const dedupKeyArray = filtered.map((item) => item.dedupKey);
          await this.executeWithConcurrency(this.api.setArchive.bind(this.api), this.operationSize, dedupKeyArray, false);
      }
      async setAsFavorite(mediaItems) {
          log(`Setting ${mediaItems.length} items as favorite`);
          const filtered = mediaItems.filter((item) => item?.isFavorite !== true);
          if (filtered.length === 0) {
              log('All target items are already favorite');
              return;
          }
          const dedupKeyArray = filtered.map((item) => item.dedupKey);
          await this.executeWithConcurrency(this.api.setFavorite.bind(this.api), this.operationSize, dedupKeyArray, true);
      }
      async unFavorite(mediaItems) {
          log(`Removing ${mediaItems.length} items from favorites`);
          const filtered = mediaItems.filter((item) => item?.isFavorite !== false);
          if (filtered.length === 0) {
              log('All target items are not favorite');
              return;
          }
          const dedupKeyArray = filtered.map((item) => item.dedupKey);
          await this.executeWithConcurrency(this.api.setFavorite.bind(this.api), this.operationSize, dedupKeyArray, false);
      }
      async addToExistingAlbum(mediaItems, targetAlbum, preserveOrder = false) {
          const existingCount = targetAlbum.itemCount ?? 0;
          const remaining = Math.max(0, ApiUtils.ALBUM_ITEM_LIMIT - existingCount);
          if (mediaItems.length <= remaining) {
              await this.addItemsToSingleAlbum(mediaItems, targetAlbum, preserveOrder);
          }
          else {
              const firstBatch = mediaItems.slice(0, remaining);
              const overflow = mediaItems.slice(remaining);
              if (firstBatch.length > 0) {
                  log(`Album "${targetAlbum.title}" can accept ${remaining} more items (limit: ${ApiUtils.ALBUM_ITEM_LIMIT})`);
                  await this.addItemsToSingleAlbum(firstBatch, targetAlbum, preserveOrder);
              }
              const overflowChunks = splitArrayIntoChunks(overflow, ApiUtils.ALBUM_ITEM_LIMIT);
              for (let i = 0; i < overflowChunks.length; i++) {
                  const chunk = overflowChunks[i];
                  if (!this.isActive()) {
                      this.notProcessedItems.push(...chunk.map((item) => item.mediaKey));
                      continue;
                  }
                  const overflowName = `${targetAlbum.title} (${i + 2})`;
                  log(`Creating overflow album "${overflowName}" for ${chunk.length} items`);
                  const newAlbumMediaKey = await this.api.createAlbum(overflowName);
                  const overflowAlbum = {
                      title: overflowName,
                      isShared: false,
                      mediaKey: newAlbumMediaKey,
                      itemCount: 0,
                  };
                  await this.addItemsToSingleAlbum(chunk, overflowAlbum, preserveOrder);
              }
          }
      }
      async addItemsToSingleAlbum(mediaItems, targetAlbum, preserveOrder) {
          log(`Adding ${mediaItems.length} items to album "${targetAlbum.title}"`);
          const mediaKeyArray = mediaItems.map((item) => item.mediaKey);
          const addItemFunction = targetAlbum.isShared
              ? this.api.addItemsToSharedAlbum.bind(this.api)
              : this.api.addItemsToAlbum.bind(this.api);
          await this.executeWithConcurrency(addItemFunction, this.operationSize, mediaKeyArray, targetAlbum.mediaKey);
          if (preserveOrder) {
              log('Setting album item order');
              const albumItems = await this.getAllMediaInAlbum(targetAlbum.mediaKey);
              const orderMap = new Map();
              mediaItems.forEach((item, index) => {
                  orderMap.set(item.dedupKey, index);
              });
              const sortedAlbumItems = [...albumItems].sort((a, b) => {
                  const indexA = orderMap.get(a.dedupKey) ?? Infinity;
                  const indexB = orderMap.get(b.dedupKey) ?? Infinity;
                  return indexA - indexB;
              });
              const sortedMediaKeys = sortedAlbumItems.map((item) => item.mediaKey);
              for (const key of sortedMediaKeys.reverse()) {
                  if (!this.isActive())
                      break;
                  await this.api.setAlbumItemOrder(targetAlbum.mediaKey, [key]);
              }
          }
      }
      async addToNewAlbum(mediaItems, targetAlbumName, preserveOrder = false) {
          log(`Creating new album "${targetAlbumName}"`);
          const album = {
              title: targetAlbumName,
              isShared: false,
              mediaKey: await this.api.createAlbum(targetAlbumName),
              itemCount: 0,
          };
          await this.addToExistingAlbum(mediaItems, album, preserveOrder);
      }
      async getBatchMediaInfoChunked(mediaItems) {
          log("Getting items' media info");
          const mediaKeyArray = mediaItems.map((item) => item.mediaKey);
          return await this.fetchChunks(this.api.getBatchMediaInfo.bind(this.api), this.infoSize, mediaKeyArray, [], assertCoversKeys);
      }
      async copyOneDescriptionFromOther(mediaItems) {
          try {
              const item = mediaItems[0];
              const itemInfoExt = await this.api.getItemInfoExt(item.mediaKey);
              if (itemInfoExt.descriptionFull || !itemInfoExt.other) {
                  return [false];
              }
              // Adding a zero-width space (U+200B) since the Google Photos API
              // doesn't allow the description to be identical to the "Other" field.
              const description = itemInfoExt.other + '\u200B';
              await this.api.setItemDescription(item.dedupKey, description);
              return [true];
          }
          catch (error) {
              console.error('Error in copyOneDescriptionFromOther:', error);
              throw error;
          }
      }
      async copyDescriptionFromOther(mediaItems) {
          log(`Copying up to ${mediaItems.length} descriptions from 'Other' field`);
          const results = await this.executeWithConcurrency(this.copyOneDescriptionFromOther.bind(this), 1, mediaItems);
          log(`Copied ${results.filter(Boolean).length} descriptions from 'Other' field`);
      }
      /**
       * Set the date/time of media items based on dates parsed from their filenames.
       * Uses exiftool-style date parsing algorithm:
       * - Looks for 4 consecutive digits as year (YYYY)
       * - Followed by 2 digits each for month, day, hour, minute, second
       * - Separator-agnostic (works with -, _, /, or no separator)
       *
       * Useful for screenshots or bulk-uploaded photos that have the date
       * in the filename but not in the embedded EXIF metadata.
       *
       * @param mediaItems - Array of media items to process.
       *
       * @example
       * // Supported filename formats:
       * // IMG_20230515_143022.jpg → 2023-05-15 14:30:22
       * // Screenshot_2023-05-15-14-30-22.png → 2023-05-15 14:30:22
       * // photo_20230515.jpg → 2023-05-15 00:00:00
       * // 2023_05_15_photo.jpg → 2023-05-15 00:00:00
       */
      async setTimestampFromFilename(mediaItems) {
          log(`Processing ${mediaItems.length} items to set dates from filenames`);
          const mediaInfoData = await this.getBatchMediaInfoChunked(mediaItems);
          const infoByKey = new Map(mediaInfoData.map((info) => [info.mediaKey, info]));
          const itemsWithInfo = mediaItems.map((item) => {
              const info = infoByKey.get(item.mediaKey);
              return {
                  ...item,
                  fileName: info?.fileName,
                  timestamp: info?.timestamp ?? item.timestamp,
                  timezoneOffset: info?.timezoneOffset ?? item.timezoneOffset,
              };
          });
          const itemsToUpdate = [];
          const browserOffsetAt = (timestamp) => -new Date(timestamp).getTimezoneOffset() * 60_000;
          for (const item of itemsWithInfo) {
              if (!item.fileName)
                  continue;
              const parsedDate = parseDateFromFilename(item.fileName);
              if (!parsedDate)
                  continue;
              const fileNameTimeAsUtc = Date.UTC(parsedDate.year, parsedDate.month - 1, parsedDate.day, parsedDate.hour, parsedDate.minute, parsedDate.second);
              // Pixel phones (PXL_...) and OneDrive on iOS (20230515_143022123_iOS) write UTC, and a Z after the time means UTC.
              // Other names hold local time.
              const isUtcFileName = parsedDate.isUtc === true || /^PXL_|^\d{8}_\d{9}_iOS(?![A-Za-z0-9])/i.test(item.fileName);
              // Google shows an item in the item's own time zone, which can differ from this browser's.
              // In the browser's zone, take the offset of the new date: summer time may differ from the old one.
              let timezoneOffset = item.timezoneOffset ?? null;
              if (timezoneOffset === null || timezoneOffset === browserOffsetAt(item.timestamp)) {
                  timezoneOffset = browserOffsetAt(isUtcFileName ? fileNameTimeAsUtc : parsedDate.timestamp);
              }
              timezoneOffset = parsedDate.utcOffset ?? timezoneOffset;
              const timestampSec = Math.floor((isUtcFileName ? fileNameTimeAsUtc : fileNameTimeAsUtc - timezoneOffset) / 1000);
              const timezoneSec = Math.floor(timezoneOffset / 1000);
              itemsToUpdate.push({
                  dedupKey: item.dedupKey,
                  timestampSec,
                  timezoneSec,
                  fileName: item.fileName,
                  formattedDate: `${formatParsedDate(parsedDate)}${isUtcFileName ? ' UTC' : ''}`,
              });
          }
          if (itemsToUpdate.length === 0) {
              log('No items with parseable dates in filenames');
              return;
          }
          log(`Found ${itemsToUpdate.length} items with parseable dates in filenames`);
          const chunks = splitArrayIntoChunks(itemsToUpdate, this.operationSize);
          const setItemsTimestamp = this.api.setItemsTimestamp.bind(this.api);
          const name = methodName(setItemsTimestamp);
          // One rejection budget for the whole update, not one per chunk.
          const stats = newBisectionStats();
          let successCount = 0;
          for (const chunk of chunks) {
              // Once the task is stopped, each remaining chunk comes back as not processed.
              const outcome = await this.applyWithBisection(setItemsTimestamp, chunk, [], [], stats);
              this.recordOutcome(name, chunk, outcome);
              const notApplied = new Set([...outcome.failed, ...outcome.notProcessed]);
              for (const item of chunk) {
                  if (notApplied.has(item))
                      continue;
                  successCount++;
                  log(`Set date for "${item.fileName}" to ${item.formattedDate}`);
              }
          }
          this.reportBisectionCap(name, stats);
          log(`Successfully set dates for ${successCount} of ${itemsToUpdate.length} items`);
      }
      async exportMetadata(mediaItems) {
          log(`Fetching metadata for ${mediaItems.length} items`);
          const mediaInfoData = await this.getBatchMediaInfoChunked(mediaItems);
          const infoByKey = new Map(mediaInfoData.map((info) => [info.mediaKey, info]));
          const headers = [
              'mediaKey',
              'dedupKey',
              'sourceAlbumMediaKey',
              'sourceAlbumTitle',
              'fileName',
              'description',
              'takenAt',
              'uploadedAt',
              'timezoneOffsetMs',
              'width',
              'height',
              'durationMs',
              'livePhotoDurationMs',
              'sizeBytes',
              'takesUpSpace',
              'spaceTakenBytes',
              'isOriginalQuality',
              'isArchived',
              'isFavorite',
              'isOwned',
              'hasLocation',
              'locationName',
              'latitude',
              'longitude',
              'thumbnailUrl',
          ];
          const rows = mediaItems.map((item) => {
              const info = infoByKey.get(item.mediaKey);
              const timestamp = info?.timestamp ?? item.timestamp;
              const creationTimestamp = info?.creationTimestamp ?? item.creationTimestamp;
              const coordinates = toDecimalDegrees(item.geoLocation?.coordinates ?? []);
              return [
                  item.mediaKey,
                  item.dedupKey,
                  item.sourceAlbumMediaKey,
                  item.sourceAlbumTitle,
                  info?.fileName ?? item.fileName,
                  info?.descriptionFull ?? item.descriptionFull ?? item.descriptionShort,
                  timestamp ? new Date(timestamp) : undefined,
                  creationTimestamp ? new Date(creationTimestamp) : undefined,
                  info?.timezoneOffset ?? item.timezoneOffset,
                  item.resWidth,
                  item.resHeight,
                  item.duration,
                  item.livePhotoDuration,
                  info?.size ?? item.size,
                  info?.takesUpSpace ?? item.takesUpSpace,
                  info?.spaceTaken ?? item.spaceTaken,
                  info?.isOriginalQuality ?? item.isOriginalQuality,
                  item.isArchived,
                  item.isFavorite,
                  item.isOwned,
                  item.geoLocation ? coordinates.length > 0 : undefined,
                  item.geoLocation?.name,
                  coordinates[0],
                  coordinates[1],
                  item.thumb,
              ];
          });
          const csv = [headers, ...rows]
              .map((row) => row.map((value) => this.toCsvValue(value)).join(','))
              .join('\n');
          // The byte order mark makes Excel read the file as UTF-8 (accents, Korean, emoji).
          this.downloadTextFile('metadata.csv', `\uFEFF${csv}\n`, 'text/csv');
          log(`Downloaded metadata for ${mediaItems.length} items`);
      }
  }
  ApiUtils.MAX_REJECTIONS_WITHOUT_SUCCESS = 50;
  /**
   * Google Photos albums have a hard limit of 20,000 items.
   * When the item count would exceed this, we split across
   * sequentially numbered albums.
   *
   * @see https://developers.google.com/photos/library/guides/manage-albums#adding-items-to-album
   */
  ApiUtils.ALBUM_ITEM_LIMIT = 20_000;

  function getFromStorage(key) {
      if (typeof localStorage !== 'undefined') {
          const userStorage = JSON.parse(localStorage.getItem(windowGlobalData.account) ?? '{}');
          const storedData = userStorage[key];
          if (storedData !== undefined && storedData !== null) {
              return storedData;
          }
          return null;
      }
      return null;
  }

  /** Actions that only read items and must never change their state. */
  const READ_ONLY_ACTIONS = new Set(['exportMetadata']);
  /**
   * Sources whose items have to be moved back into the library before a
   * state-changing action can apply to them.
   */
  const SOURCE_PREP_ACTIONS = {
      trash: {
          actionId: 'restoreTrash',
          done: 'restored from trash',
          hint: 'Trash source: every action except Export Metadata restores the items from trash first, then applies.',
      },
      lockedFolder: {
          actionId: 'unLock',
          done: 'moved out of the locked folder',
          hint: 'Locked Folder source: every action except Export Metadata moves the items out of the locked folder first, then applies.',
      },
  };
  /**
   * Returns the step that runs before `actionId` on `source`, e.g. restoring
   * trashed items before adding them to an album. Read-only actions and the
   * prep action itself get no extra step.
   */
  function getPrepAction(actionId, source) {
      if (READ_ONLY_ACTIONS.has(actionId))
          return undefined;
      const prep = SOURCE_PREP_ACTIONS[source];
      if (!prep || prep.actionId === actionId)
          return undefined;
      return prep;
  }
  /** Action bar hint for the source, if it adds a prep step. */
  function getSourceActionHint(source) {
      return SOURCE_PREP_ACTIONS[source]?.hint;
  }

  class Core {
      constructor() {
          this.processRunning = false;
          /** Incremented by every {@link actionWithFilter} call. */
          this.runCounter = 0;
          /** The run that owns {@link isProcessRunning}, or null when none does. */
          this.activeRunId = null;
          /**
           * True from the start of a run until it has fully unwound, even after Stop.
           * A new run can't start before then, so a stopped run's pending reads,
           * filters and writes never overlap a newer run.
           */
          this.runInFlight = false;
          this.api = new Api();
          this.actionHandlers = {
              restoreTrash: async (p) => p.apiUtils.restoreFromTrash(p.mediaItems),
              unLock: async (p) => p.apiUtils.removeFromLockedFolder(p.mediaItems),
              lock: async (p) => p.apiUtils.moveToLockedFolder(p.mediaItems),
              toExistingAlbum: async (p) => {
                  if (!p.targetAlbum)
                      throw new Error(Core.actionInputError('toExistingAlbum', p) ?? 'No target album specified');
                  await p.apiUtils.addToExistingAlbum(p.mediaItems, p.targetAlbum, p.preserveOrder);
              },
              toNewAlbum: async (p) => {
                  if (!p.newTargetAlbumName)
                      throw new Error('No album name specified');
                  await p.apiUtils.addToNewAlbum(p.mediaItems, p.newTargetAlbumName, p.preserveOrder);
              },
              toTrash: async (p) => p.apiUtils.moveToTrash(p.mediaItems),
              removeFromAlbum: async (p) => {
                  if (p.source !== 'albums') {
                      throw new Error('Remove from album requires the Albums source');
                  }
                  await p.apiUtils.removeFromAlbum(p.mediaItems);
              },
              toArchive: async (p) => p.apiUtils.sendToArchive(p.mediaItems),
              unArchive: async (p) => p.apiUtils.unArchive(p.mediaItems),
              toFavorite: async (p) => p.apiUtils.setAsFavorite(p.mediaItems),
              unFavorite: async (p) => p.apiUtils.unFavorite(p.mediaItems),
              copyDescFromOther: async (p) => p.apiUtils.copyDescriptionFromOther(p.mediaItems),
              setDateFromFilename: async (p) => p.apiUtils.setTimestampFromFilename(p.mediaItems),
              exportMetadata: async (p) => {
                  // Trash and Locked Folder items are not in the library, so it can't tell their location.
                  const isInLibrary = p.source !== 'trash' && p.source !== 'lockedFolder';
                  const mediaItems = isInLibrary ? await this.addLocationsFromLibrary(p.mediaItems) : p.mediaItems;
                  if (!p.apiUtils.isActive())
                      return;
                  await p.apiUtils.exportMetadata(mediaItems);
              },
          };
      }
      /**
       * True while a task (or an album refresh) is running. The UI reads it, and
       * the Stop button sets it to false. Setting it from outside also detaches
       * the current run, so that run stays stopped even if a new run starts
       * before it has finished unwinding.
       */
      get isProcessRunning() {
          return this.processRunning;
      }
      set isProcessRunning(value) {
          this.processRunning = value;
          this.activeRunId = null;
      }
      /**
       * True while run `runId` may keep working: the process is running and no
       * Stop or newer run has replaced it. A stopped run that is still awaiting
       * a request checks this, not {@link isProcessRunning}, so it can't pick up
       * the flag of a run started after it.
       */
      /** True while a task or album refresh is running, or a stopped run is still unwinding. */
      get isBusy() {
          return this.processRunning || this.runInFlight;
      }
      isRunActive(runId) {
          return this.processRunning && this.activeRunId === runId;
      }
      startRun() {
          const runId = ++this.runCounter;
          this.processRunning = true;
          this.activeRunId = runId;
          return runId;
      }
      /** Clears the running flag, but only if `runId` still owns it. */
      finishRun(runId) {
          if (this.activeRunId !== runId)
              return;
          this.processRunning = false;
          this.activeRunId = null;
      }
      /**
       * Returns why `actionId` can't run with these inputs, or null if it can.
       * Checked before any item is read or changed, so e.g. Trash items are never
       * restored for an "Add to album" whose target album no longer exists.
       */
      static actionInputError(actionId, params) {
          if (actionId === 'toExistingAlbum' && !params.targetAlbum) {
              return 'No target album specified. Refresh the album list and pick the album again.';
          }
          if (actionId === 'toNewAlbum' && !params.newTargetAlbumName)
              return 'No album name specified';
          if (actionId === 'removeFromAlbum' && params.source !== 'albums') {
              return 'Remove from album requires the Albums source';
          }
          return null;
      }
      async getAndFilterMedia(filter, source) {
          const mediaItems = await this.fetchMediaItems(source, filter);
          log(`Found items: ${mediaItems.length}`);
          if (!this.isProcessRunning || !mediaItems?.length)
              return mediaItems;
          const filteredItems = await this.applyFilters(mediaItems, filter, source);
          return filteredItems;
      }
      async fetchMediaItems(source, filter) {
          const sourceHandlers = {
              library: async () => {
                  log('Reading library');
                  return filter.dateType === 'uploaded'
                      ? await this.getLibraryItemsByUploadDate(filter)
                      : await this.getLibraryItemsByTakenDate(filter);
              },
              search: async () => {
                  log('Reading search results');
                  return await this.apiUtils.getAllSearchItems(filter.searchQuery ?? '');
              },
              trash: async () => {
                  log('Getting trash items');
                  return await this.apiUtils.getAllTrashItems();
              },
              lockedFolder: async () => {
                  log('Getting locked folder items');
                  return await this.apiUtils.getAllLockedFolderItems();
              },
              favorites: async () => {
                  log('Getting favorite items');
                  return await this.apiUtils.getAllFavoriteItems();
              },
              sharedLinks: async () => {
                  log('Getting shared links');
                  const sharedLinks = await this.apiUtils.getAllSharedLinks();
                  if (!sharedLinks || sharedLinks.length === 0) {
                      log('No shared links found', 'error');
                      return [];
                  }
                  log(`Shared Links Found: ${sharedLinks.length}`);
                  const sharedLinkItems = await mapWithConcurrency(sharedLinks, this.apiUtils.maxConcurrentBatchApiReq, async (sharedLink) => {
                      log('Getting shared link items');
                      return await this.apiUtils.getAllMediaInSharedLink(sharedLink.linkId);
                  });
                  return sharedLinkItems.flat();
              },
              albums: async () => {
                  if (!filter.albumsInclude) {
                      log('No target album!', 'error');
                      throw new Error('no target album');
                  }
                  const albumMediaKeys = Array.isArray(filter.albumsInclude) ? filter.albumsInclude : [filter.albumsInclude];
                  // Only trust a known boolean isShared; a missing value (stale/old cache) stays unknown so the fetch below resolves it.
                  const sharedByAlbumKey = new Map((getFromStorage('albums') ?? [])
                      .filter((album) => typeof album.isShared === 'boolean')
                      .map((album) => [album.mediaKey, album.isShared]));
                  if (albumMediaKeys.some((albumMediaKey) => !sharedByAlbumKey.has(albumMediaKey))) {
                      const albums = await this.apiUtils.getAllAlbums();
                      for (const album of albums) {
                          if (typeof album.isShared === 'boolean')
                              sharedByAlbumKey.set(album.mediaKey, album.isShared);
                      }
                  }
                  const albumItems = await mapWithConcurrency(albumMediaKeys, this.apiUtils.maxConcurrentBatchApiReq, async (albumMediaKey) => {
                      log('Getting album items');
                      const { title: albumTitle, items } = await this.apiUtils.getAllMediaInAlbumWithContext(albumMediaKey);
                      return items.map((item) => ({
                          ...item,
                          sourceAlbumMediaKey: albumMediaKey,
                          sourceAlbumTitle: albumTitle,
                          sourceAlbumIsShared: sharedByAlbumKey.get(albumMediaKey) ?? false,
                      }));
                  });
                  return albumItems.flat();
              },
          };
          const handler = sourceHandlers[source];
          if (!handler) {
              log(`Unknown source: ${source}`, 'error');
              return [];
          }
          const mediaItems = await handler();
          log('Source read complete');
          return mediaItems;
      }
      async applyFilters(mediaItems, filter, source) {
          let filteredItems = mediaItems;
          const filtersToApply = [
              {
                  condition: source !== 'library' && Boolean(filter.lowerBoundaryDate ?? filter.higherBoundaryDate),
                  method: () => filterByDate(filteredItems, filter),
              },
              {
                  condition: !!filter.albumsExclude,
                  method: async () => await this.excludeAlbumItems(filteredItems, filter),
              },
              {
                  condition: !!filter.excludeShared,
                  method: async () => await this.excludeSharedItems(filteredItems),
              },
              {
                  condition: !!filter.owned,
                  method: () => filterOwned(filteredItems, filter),
              },
              {
                  condition: Boolean(filter.hasLocation ?? filter.boundSouth ?? filter.boundWest ?? filter.boundNorth ?? filter.boundEast),
                  method: async () => filterByLocation(await this.addLocationsFromLibrary(filteredItems), filter),
              },
              {
                  condition: !!filter.uploadStatus,
                  method: () => filterByUploadStatus(filteredItems, filter),
              },
              {
                  condition: !!filter.archived,
                  method: () => filterArchived(filteredItems, filter),
              },
              {
                  condition: Boolean(filter.favorite ?? filter.excludeFavorites),
                  method: () => filterFavorite(filteredItems, filter),
              },
              {
                  condition: !!filter.type,
                  method: () => filterByMediaType(filteredItems, filter),
              },
              {
                  condition: Boolean(filter.minWidth ?? filter.maxWidth ?? filter.minHeight ?? filter.maxHeight),
                  method: () => resolutionFilter(filteredItems, filter),
              },
              {
                  condition: Boolean(filter.minDuration ?? filter.maxDuration),
                  method: () => durationFilter(filteredItems, filter),
              },
          ];
          for (const { condition, method } of filtersToApply) {
              if (condition && filteredItems.length) {
                  filteredItems = await method();
              }
          }
          if (filteredItems.length &&
              (filter.space ?? filter.quality ?? filter.lowerBoundarySize ?? filter.higherBoundarySize ?? filter.fileNameRegex ?? filter.descriptionRegex)) {
              filteredItems = await this.extendMediaItemsWithMediaInfo(filteredItems);
              const extendedFilters = [
                  { condition: !!filter.fileNameRegex, method: () => fileNameFilter(filteredItems, filter) },
                  { condition: !!filter.descriptionRegex, method: () => descriptionFilter(filteredItems, filter) },
                  { condition: !!filter.space, method: () => spaceFilter(filteredItems, filter) },
                  { condition: !!filter.quality, method: () => qualityFilter(filteredItems, filter) },
                  {
                      condition: Boolean(filter.lowerBoundarySize ?? filter.higherBoundarySize),
                      method: () => sizeFilter(filteredItems, filter),
                  },
              ];
              for (const { condition, method } of extendedFilters) {
                  if (condition && filteredItems.length) {
                      filteredItems = method();
                  }
              }
          }
          if (filter.sortBySize && filteredItems.length) {
              filteredItems = await this.extendMediaItemsWithMediaInfo(filteredItems);
              filteredItems.sort((a, b) => (b.size ?? 0) - (a.size ?? 0));
          }
          if (filteredItems.length > 0 && filter.similarityThreshold) {
              // A photo read from two albums is one photo, not a pair of similar ones.
              const photoKey = (item) => item.dedupKey || `mediaKey:${item.mediaKey}`;
              const copiesByPhotoKey = new Map();
              for (const item of filteredItems) {
                  const copies = copiesByPhotoKey.get(photoKey(item));
                  if (copies)
                      copies.push(item);
                  else
                      copiesByPhotoKey.set(photoKey(item), [item]);
              }
              const onePerPhoto = [...copiesByPhotoKey.values()].map((copies) => copies.find((copy) => copy.thumb) ?? copies[0]);
              const similarItems = await filterSimilar(this, onePerPhoto, filter);
              // "Remove from album" needs the entry of every album the photo is in.
              filteredItems = similarItems.flatMap((item) => copiesByPhotoKey.get(photoKey(item)) ?? [item]);
          }
          return filteredItems;
      }
      withoutItems(mediaItems, excludedItems) {
          // An item without this key can't be recognised in the library, so it could not be protected.
          if (excludedItems.some((item) => !item.dedupKey))
              throw new Error('Google returned an item to exclude without its key');
          const excludeKeys = new Set(excludedItems.map((item) => item.dedupKey));
          return mediaItems.filter((mediaItem) => !excludeKeys.has(mediaItem.dedupKey));
      }
      async excludeAlbumItems(mediaItems, filter) {
          const albumMediaKeys = Array.isArray(filter.albumsExclude) ? filter.albumsExclude : [filter.albumsExclude ?? ''];
          const excludedItemArrays = await mapWithConcurrency(albumMediaKeys, this.apiUtils.maxConcurrentBatchApiReq, async (albumMediaKey) => {
              log('Getting album items to exclude');
              return await this.apiUtils.getAllMediaInAlbum(albumMediaKey);
          });
          log('Excluding album items');
          return this.withoutItems(mediaItems, excludedItemArrays.flat());
      }
      async excludeSharedItems(mediaItems) {
          log('Getting shared links items to exclude');
          const sharedLinks = await this.apiUtils.getAllSharedLinks();
          const excludedItemArrays = await mapWithConcurrency(sharedLinks, this.apiUtils.maxConcurrentBatchApiReq, async (sharedLink) => {
              return await this.apiUtils.getAllMediaInSharedLink(sharedLink.linkId);
          });
          log('Excluding shared items');
          return this.withoutItems(mediaItems, excludedItemArrays.flat());
      }
      async extendMediaItemsWithMediaInfo(mediaItems) {
          const mediaInfoData = await this.apiUtils.getBatchMediaInfoChunked(mediaItems);
          const infoByKey = new Map(mediaInfoData.map((info) => [info.mediaKey, info]));
          const extendedMediaItems = mediaItems.map((item) => {
              const matchingInfoItem = infoByKey.get(item.mediaKey);
              return { ...item, ...matchingInfoItem };
          });
          return extendedMediaItems;
      }
      /**
       * Fills in missing locations from the library timeline, the only list that
       * includes them. Items are matched by dedupKey. An item that is not in the
       * library (e.g. someone else's photo in a shared album) keeps an unknown location.
       */
      async addLocationsFromLibrary(mediaItems) {
          const itemsWithoutLocationInfo = mediaItems.filter((item) => !item.geoLocation);
          if (itemsWithoutLocationInfo.length === 0)
              return mediaItems;
          let earliestTimestamp = Infinity;
          let latestTimestamp = -Infinity;
          for (const { timestamp } of itemsWithoutLocationInfo) {
              if (!Number.isFinite(timestamp))
                  continue;
              earliestTimestamp = Math.min(earliestTimestamp, timestamp);
              latestTimestamp = Math.max(latestTimestamp, timestamp);
          }
          if (earliestTimestamp === Infinity)
              return mediaItems;
          log('Reading locations from the library');
          const libraryItems = await this.getLibraryItemsByTakenDate({
              intervalType: 'include',
              lowerBoundaryDate: new Date(earliestTimestamp).toISOString(),
              higherBoundaryDate: new Date(latestTimestamp).toISOString(),
          });
          const locationByDedupKey = new Map(libraryItems.filter((item) => item.dedupKey).map((item) => [item.dedupKey, item.geoLocation]));
          const itemsWithLocations = mediaItems.map((item) => ({
              ...item,
              geoLocation: item.geoLocation ?? locationByDedupKey.get(item.dedupKey),
          }));
          const unknownLocationCount = itemsWithLocations.filter((item) => !item.geoLocation).length;
          if (unknownLocationCount > 0)
              log(`Location unknown for ${unknownLocationCount} items that are not in your library`);
          return itemsWithLocations;
      }
      async getLibraryItemsByTakenDate(filter) {
          let source;
          if (filter.archived === 'true') {
              source = 'archive';
          }
          else if (filter.archived === 'false') {
              source = 'library';
          }
          let lowerBoundaryDate = new Date(filter.lowerBoundaryDate ?? '').getTime();
          let higherBoundaryDate = new Date(filter.higherBoundaryDate ?? '').getTime();
          lowerBoundaryDate = isNaN(lowerBoundaryDate) ? -Infinity : lowerBoundaryDate;
          higherBoundaryDate = isNaN(higherBoundaryDate) ? Infinity : higherBoundaryDate;
          const mediaItems = [];
          let nextPageId = null;
          const seen = new Set();
          const readPage = async (timestamp) => {
              const page = await this.api.getItemsByTakenDate(timestamp, source ?? null, nextPageId);
              nextPageId = getNextPageId(page, nextPageId, seen) ?? null;
              return page;
          };
          if ((Number.isInteger(lowerBoundaryDate) || Number.isInteger(higherBoundaryDate)) && filter.intervalType === 'include') {
              let nextPageTimestamp = higherBoundaryDate !== Infinity ? higherBoundaryDate : null;
              do {
                  if (!this.isProcessRunning)
                      return mediaItems;
                  const requestedPageId = nextPageId;
                  const mediaPage = await readPage(nextPageTimestamp);
                  if (!mediaPage?.items?.length) {
                      // Keep the timestamp while advancing by token. Without a token,
                      // repeating a timestamp-only request would loop forever.
                      if (nextPageId)
                          continue;
                      break;
                  }
                  // Without a token, a page that ends after the requested time repeats newer items: nothing older is left.
                  if (!requestedPageId && !nextPageId && nextPageTimestamp !== null && mediaPage.lastItemTimestamp > nextPageTimestamp)
                      break;
                  nextPageTimestamp = mediaPage.lastItemTimestamp - 1;
                  mediaPage.items = mediaPage.items.filter((item) => item.timestamp >= lowerBoundaryDate && item.timestamp <= higherBoundaryDate);
                  if (!mediaPage.items || mediaPage.items.length === 0)
                      continue;
                  log(`Found ${mediaPage.items.length} items`);
                  mediaItems.push(...mediaPage.items);
                  // With a token, the next page can start with more items of the same millisecond as the last one.
              } while ((nextPageId && !nextPageTimestamp) || (nextPageTimestamp !== null && (nextPageId ? nextPageTimestamp + 1 : nextPageTimestamp) >= lowerBoundaryDate));
          }
          else if ((Number.isInteger(lowerBoundaryDate) || Number.isInteger(higherBoundaryDate)) && filter.intervalType === 'exclude') {
              let nextPageTimestamp = null;
              let isRestExcluded = false;
              do {
                  if (!this.isProcessRunning)
                      return mediaItems;
                  const mediaPage = await readPage(nextPageTimestamp);
                  if (!mediaPage?.items?.length)
                      continue;
                  nextPageTimestamp = mediaPage.lastItemTimestamp - 1;
                  mediaPage.items = mediaPage.items.filter((item) => item.timestamp < lowerBoundaryDate || item.timestamp > higherBoundaryDate);
                  if (nextPageTimestamp > lowerBoundaryDate && nextPageTimestamp < higherBoundaryDate) {
                      // Without a "From" date, everything older is excluded: there is no date to jump to.
                      if (lowerBoundaryDate === -Infinity)
                          isRestExcluded = true;
                      else
                          nextPageTimestamp = lowerBoundaryDate;
                  }
                  if (!mediaPage.items || mediaPage.items.length === 0)
                      continue;
                  log(`Found ${mediaPage.items.length} items`);
                  mediaItems.push(...mediaPage.items);
              } while (nextPageId && !isRestExcluded);
          }
          else {
              let nextPageTimestamp = null;
              do {
                  if (!this.isProcessRunning)
                      return mediaItems;
                  const mediaPage = await readPage(nextPageTimestamp);
                  if (!mediaPage?.items?.length)
                      continue;
                  nextPageTimestamp = mediaPage.lastItemTimestamp - 1;
                  log(`Found ${mediaPage.items.length} items`);
                  mediaItems.push(...mediaPage.items);
              } while (nextPageId);
          }
          return mediaItems;
      }
      async getLibraryItemsByUploadDate(filter) {
          let lowerBoundaryDate = new Date(filter.lowerBoundaryDate ?? '').getTime();
          let higherBoundaryDate = new Date(filter.higherBoundaryDate ?? '').getTime();
          lowerBoundaryDate = isNaN(lowerBoundaryDate) ? -Infinity : lowerBoundaryDate;
          higherBoundaryDate = isNaN(higherBoundaryDate) ? Infinity : higherBoundaryDate;
          const mediaItems = [];
          let nextPageId = null;
          const seen = new Set();
          let skipTheRest = false;
          do {
              if (!this.isProcessRunning)
                  return mediaItems;
              const mediaPage = await this.api.getItemsByUploadedDate(nextPageId);
              nextPageId = getNextPageId(mediaPage, nextPageId, seen) ?? null;
              if (!mediaPage?.items?.length)
                  continue;
              const lastTimeStamp = mediaPage.items[mediaPage.items.length - 1].creationTimestamp;
              let filteredPageItems = mediaPage.items;
              if (filter.intervalType === 'include') {
                  filteredPageItems = mediaPage.items.filter((item) => item.creationTimestamp >= lowerBoundaryDate && item.creationTimestamp <= higherBoundaryDate);
                  skipTheRest = lastTimeStamp < lowerBoundaryDate;
              }
              else if (filter.intervalType === 'exclude') {
                  filteredPageItems = mediaPage.items.filter((item) => item.creationTimestamp < lowerBoundaryDate || item.creationTimestamp > higherBoundaryDate);
              }
              if (!filteredPageItems || filteredPageItems.length === 0)
                  continue;
              log(`Found ${filteredPageItems.length} items`);
              mediaItems.push(...filteredPageItems);
          } while (nextPageId && !skipTheRest);
          return mediaItems;
      }
      preChecks(filter) {
          if (filter.fileNameRegex) {
              const isValid = isPatternValid(filter.fileNameRegex);
              if (isValid !== true)
                  throw new Error(String(isValid));
          }
          if (filter.descriptionRegex) {
              const isValid = isPatternValid(filter.descriptionRegex);
              if (isValid !== true)
                  throw new Error(String(isValid));
          }
          // With "Exclude", a reversed interval would match the whole library.
          if (new Date(filter.lowerBoundaryDate ?? '').getTime() > new Date(filter.higherBoundaryDate ?? '').getTime()) {
              throw new Error('Invalid Date Interval: From must not be later than To');
          }
          if (parseInt(filter.lowerBoundarySize ?? '0') >= parseInt(filter.higherBoundarySize ?? '0') &&
              parseInt(filter.lowerBoundarySize ?? '0') > 0 && parseInt(filter.higherBoundarySize ?? '0') > 0) {
              throw new Error('Invalid Size Filter');
          }
          const minW = parseInt(filter.minWidth ?? '0');
          const maxW = parseInt(filter.maxWidth ?? '0');
          if (minW > 0 && maxW > 0 && minW >= maxW) {
              throw new Error('Invalid Resolution Filter: Min Width must be less than Max Width');
          }
          const minH = parseInt(filter.minHeight ?? '0');
          const maxH = parseInt(filter.maxHeight ?? '0');
          if (minH > 0 && maxH > 0 && minH >= maxH) {
              throw new Error('Invalid Resolution Filter: Min Height must be less than Max Height');
          }
          const minDuration = parseFloat(filter.minDuration ?? '');
          const maxDuration = parseFloat(filter.maxDuration ?? '');
          if (!isNaN(minDuration) && minDuration < 0) {
              throw new Error('Invalid Duration Filter: Min Duration must not be negative');
          }
          if (!isNaN(maxDuration) && maxDuration < 0) {
              throw new Error('Invalid Duration Filter: Max Duration must not be negative');
          }
          if (!isNaN(minDuration) && !isNaN(maxDuration) && minDuration >= maxDuration) {
              throw new Error('Invalid Duration Filter: Min Duration must be less than Max Duration');
          }
          const bS = parseFloat(filter.boundSouth ?? '');
          const bW = parseFloat(filter.boundWest ?? '');
          const bN = parseFloat(filter.boundNorth ?? '');
          const bE = parseFloat(filter.boundEast ?? '');
          const hasSomeBounds = [bS, bW, bN, bE].some((v) => !isNaN(v));
          const hasAllBounds = [bS, bW, bN, bE].every((v) => !isNaN(v));
          if (hasSomeBounds && !hasAllBounds) {
              throw new Error('Bounding Box: All four coordinates (South, West, North, East) are required');
          }
          if (hasAllBounds && bS >= bN) {
              throw new Error('Bounding Box: South latitude must be less than North latitude');
          }
      }
      async actionWithFilter(action, filter, source, targetAlbum, newTargetAlbumName, apiSettings) {
          try {
              this.preChecks(filter);
          }
          catch (error) {
              log(String(error), 'error');
              return;
          }
          const inputError = Core.actionInputError(action.elementId, { source, targetAlbum, newTargetAlbumName });
          if (inputError) {
              log(inputError, 'error');
              return;
          }
          if (this.isBusy) {
              log(this.runInFlight
                  ? 'The previous task is still stopping (waiting for requests already sent). Try again in a moment.'
                  : 'Another task is running', 'error');
              return;
          }
          const runId = this.startRun();
          this.runInFlight = true;
          // Kept in a local: a newer run replaces this.apiUtils, and this run's
          // writes and summary must keep using its own instance.
          let apiUtils;
          try {
              apiUtils = new ApiUtils(this, apiSettings ?? apiSettingsDefault, runId);
          }
          catch (error) {
              // Never leave the busy flags set: that would lock the action bar until reload.
              this.finishRun(runId);
              this.runInFlight = false;
              throw error;
          }
          this.apiUtils = apiUtils;
          try {
              document.dispatchEvent(new Event('change'));
              const startTime = new Date();
              const mediaItems = await this.getAndFilterMedia(filter, source);
              if (!this.isRunActive(runId)) {
                  log('Stopped before any items were changed');
                  return;
              }
              if (!mediaItems?.length) {
                  log('No items to process');
                  return;
              }
              await this.executeAction(action, {
                  mediaItems,
                  source,
                  targetAlbum,
                  newTargetAlbumName,
                  preserveOrder: Boolean(filter.similarityThreshold ?? filter.sortBySize),
                  apiUtils,
              });
              const elapsed = timeToHHMMSS(new Date().getTime() - startTime.getTime());
              const failedCount = apiUtils.failedItems.length;
              const notProcessedCount = apiUtils.notProcessedItems.length;
              if (failedCount > 0) {
                  log(`${failedCount} items could not be processed. See the errors above; the browser console lists their keys.`, 'error');
              }
              if (!this.isRunActive(runId) || notProcessedCount > 0) {
                  // Never green: the user stopped the task, so some of it may not have run.
                  const failedPart = failedCount > 0 ? `, ${failedCount} failed` : '';
                  log(`Stopped: ${apiUtils.appliedCount} items applied, ${notProcessedCount} not processed${failedPart} (${elapsed})`, 'error');
              }
              else if (failedCount > 0) {
                  log(`Task finished with errors in ${elapsed}`, 'error');
              }
              else {
                  log(`Task completed in ${elapsed}`, 'success');
              }
          }
          catch (error) {
              if (error instanceof TaskStoppedError) {
                  log(`Stopped: ${error.message}. ${apiUtils.appliedCount} items applied`, 'error');
              }
              else {
                  log((error instanceof Error ? error.stack : String(error)) ?? 'Unknown error', 'error');
              }
          }
          finally {
              this.finishRun(runId);
              this.runInFlight = false;
              document.dispatchEvent(new Event('change'));
          }
      }
      async executeAction(action, params) {
          const apiUtils = params.apiUtils ?? this.apiUtils;
          if (!apiUtils.isActive())
              return;
          log(`Items to process: ${params.mediaItems.length}`);
          const actionId = action.elementId;
          const handler = this.actionHandlers[actionId];
          if (!handler) {
              log(`Unknown action: ${actionId}`, 'error');
              return;
          }
          // Before the prep step: never restore or unlock items for an action that can't run.
          const inputError = Core.actionInputError(actionId, params);
          if (inputError)
              throw new Error(inputError);
          let mediaItems = params.mediaItems;
          // Trash / Locked Folder items must be moved back into the library before
          // a state-changing action can apply to them. Read-only actions skip this.
          const prep = getPrepAction(actionId, params.source);
          if (prep) {
              log(`Source requires items to be ${prep.done} before "${actionId}"`);
              const failedBefore = apiUtils.failedItems.length;
              const notProcessedBefore = apiUtils.notProcessedItems.length;
              await this.actionHandlers[prep.actionId]({ ...params, apiUtils });
              // Checks this run, not the shared flag: a newer run must not revive a stopped one.
              if (!apiUtils.isActive())
                  return;
              // Restore and unlock record their items by dedupKey. Items that weren't
              // moved stay in the trash / locked folder; don't apply the action to them.
              const notMoved = new Set([
                  ...apiUtils.failedItems.slice(failedBefore),
                  ...apiUtils.notProcessedItems.slice(notProcessedBefore),
              ]);
              if (notMoved.size > 0) {
                  mediaItems = mediaItems.filter((item) => !notMoved.has(item.dedupKey));
                  log(`${params.mediaItems.length - mediaItems.length} items were not ${prep.done} and are skipped for "${actionId}"`, 'error');
                  if (mediaItems.length === 0)
                      return;
              }
          }
          await handler({ ...params, mediaItems, apiUtils });
      }
  }

  const core = new Core();
  const apiUtils = new ApiUtils(core);
  unsafeWindow.gptkApi = new Api();
  unsafeWindow.gptkCore = core;
  unsafeWindow.gptkApiUtils = apiUtils;

  function updateUI() {
      function toggleVisibility(element, toggle) {
          const allDescendants = element.querySelectorAll('input, select, button, textarea');
          if (toggle) {
              element.style.display = 'block';
              for (const node of allDescendants)
                  node.disabled = false;
          }
          else {
              element.style.display = 'none';
              for (const node of allDescendants)
                  node.disabled = true;
          }
      }
      function filterPreviewUpdate() {
          const previewElement = document.querySelector('.filter-preview span');
          if (!previewElement)
              return;
          try {
              const description = generateFilterDescription(getFormData('.filters-form'));
              previewElement.textContent = description;
          }
          catch {
              previewElement.textContent = 'Failed to generate description';
          }
      }
      function isActiveTab(tabName) {
          const checkedInput = document.querySelector('input[name="source"]:checked');
          return checkedInput?.id === tabName;
      }
      function lockedFolderTabState() {
          const lockedFolderTab = document.getElementById('lockedFolder');
          if (lockedFolderTab && !window.location.href.includes('lockedfolder')) {
              lockedFolderTab.disabled = true;
              if (lockedFolderTab.parentNode instanceof HTMLElement) {
                  lockedFolderTab.parentNode.title = 'To process items in the locked folder, you must open GPTK while in it';
              }
          }
      }
      function updateActionButtonStates() {
          const setDisabled = (id, disabled) => {
              const el = document.getElementById(id);
              if (el)
                  el.disabled = disabled;
          };
          setDisabled('unArchive', archivedExcluded);
          setDisabled('toFavorite', favoritesOnly || isActiveTab('favorites'));
          setDisabled('unFavorite', favoritesExcluded);
          setDisabled('toArchive', archivedOnly);
          setDisabled('restoreTrash', !isActiveTab('trash'));
          setDisabled('toTrash', isActiveTab('trash'));
          setDisabled('lock', isActiveTab('lockedFolder'));
          setDisabled('unLock', !isActiveTab('lockedFolder'));
          setDisabled('copyDescFromOther', isActiveTab('trash'));
          const hintEl = document.querySelector('.source-action-hint');
          if (hintEl) {
              const activeSource = document.querySelector('input[name="source"]:checked')?.id;
              const hint = activeSource ? getSourceActionHint(activeSource) : undefined;
              hintEl.textContent = hint ?? '';
              hintEl.hidden = !hint;
          }
          // Soft-disabled (not the `disabled` attribute) so the hint tooltip still
          // shows on hover — browsers suppress title tooltips on disabled buttons.
          const removeFromAlbumBtn = document.getElementById('removeFromAlbum');
          if (removeFromAlbumBtn) {
              const albumsActive = isActiveTab('albums');
              removeFromAlbumBtn.classList.toggle('not-applicable', !albumsActive);
              removeFromAlbumBtn.setAttribute('aria-disabled', String(!albumsActive));
              removeFromAlbumBtn.title = albumsActive
                  ? 'Remove items from their album'
                  : 'Source must be Albums to remove items from an album';
          }
      }
      function updateFilterVisibility() {
          const filterElements = {
              livePhotoType: (document.querySelector('.type input[value=live]'))?.parentNode,
              includeAlbums: document.querySelector('.include-albums'),
              owned: document.querySelector('.owned'),
              location: document.querySelector('.location'),
              search: document.querySelector('.search'),
              favorite: document.querySelector('.favorite'),
              quality: document.querySelector('.quality'),
              size: document.querySelector('.size'),
              resolution: document.querySelector('.resolution'),
              filename: document.querySelector('.filename'),
              description: document.querySelector('.description'),
              space: document.querySelector('.space'),
              excludeAlbums: document.querySelector('.exclude-albums'),
              uploadStatus: document.querySelector('.upload-status'),
              archive: document.querySelector('.archive'),
              excludeShared: document.querySelector('.exclude-shared'),
              excludeFavorite: document.querySelector('.exclude-favorites'),
          };
          Object.values(filterElements).forEach((el) => {
              if (el)
                  toggleVisibility(el, false);
          });
          if (isActiveTab('albums') && filterElements.includeAlbums) {
              toggleVisibility(filterElements.includeAlbums, true);
          }
          if (['library', 'search', 'favorites'].some(isActiveTab)) {
              if (filterElements.owned)
                  toggleVisibility(filterElements.owned, true);
              if (filterElements.uploadStatus)
                  toggleVisibility(filterElements.uploadStatus, true);
              if (filterElements.archive)
                  toggleVisibility(filterElements.archive, true);
          }
          if (isActiveTab('search')) {
              if (filterElements.search)
                  toggleVisibility(filterElements.search, true);
              if (filterElements.favorite)
                  toggleVisibility(filterElements.favorite, true);
          }
          if (!isActiveTab('trash')) {
              if (filterElements.livePhotoType)
                  toggleVisibility(filterElements.livePhotoType, true);
              if (filterElements.quality)
                  toggleVisibility(filterElements.quality, true);
              if (filterElements.size)
                  toggleVisibility(filterElements.size, true);
              if (filterElements.resolution)
                  toggleVisibility(filterElements.resolution, true);
              if (filterElements.filename)
                  toggleVisibility(filterElements.filename, true);
              if (filterElements.description)
                  toggleVisibility(filterElements.description, true);
              if (filterElements.space)
                  toggleVisibility(filterElements.space, true);
              if (!isActiveTab('lockedFolder')) {
                  if (filterElements.location)
                      toggleVisibility(filterElements.location, true);
                  if (filterElements.excludeAlbums)
                      toggleVisibility(filterElements.excludeAlbums, true);
              }
              if (!isActiveTab('sharedLinks') && filterElements.excludeShared) {
                  toggleVisibility(filterElements.excludeShared, true);
              }
          }
          if (isActiveTab('library') && filterElements.excludeFavorite) {
              toggleVisibility(filterElements.excludeFavorite, true);
          }
      }
      lockedFolderTabState();
      const filter = getFormData('.filters-form');
      const favoritesOnly = filter.favorite === 'true';
      const favoritesExcluded = filter.excludeFavorites === 'true' || filter.favorite === 'false';
      const archivedOnly = filter.archived === 'true';
      const archivedExcluded = filter.archived === 'false';
      if (core.isBusy) {
          // Also while a stopped task is still unwinding: a new task can't start until it has.
          disableActionBar(true);
          const stopBtn = document.getElementById('stopProcess');
          if (stopBtn)
              stopBtn.style.display = core.isProcessRunning ? 'block' : 'none';
      }
      else {
          const stopBtn = document.getElementById('stopProcess');
          if (stopBtn)
              stopBtn.style.display = 'none';
          disableActionBar(false);
          updateActionButtonStates();
      }
      updateFilterVisibility();
      filterPreviewUpdate();
      highlightActiveFilters();
  }
  function hasChangedFromDefault(container) {
      const textInputs = container.querySelectorAll('input[type="text"], input[type="input"], input[type="number"], input[type="datetime-local"]');
      for (const input of textInputs) {
          if (input.value.trim() !== input.defaultValue.trim())
              return true;
      }
      const radios = container.querySelectorAll('input[type="radio"]');
      for (const radio of radios) {
          if (radio.checked !== radio.defaultChecked)
              return true;
      }
      const checkboxes = container.querySelectorAll('input[type="checkbox"]');
      for (const checkbox of checkboxes) {
          if (checkbox.checked !== checkbox.defaultChecked)
              return true;
      }
      const selects = container.querySelectorAll('select');
      for (const select of selects) {
          for (const option of select.options) {
              if (option.selected !== option.defaultSelected)
                  return true;
          }
      }
      return false;
  }
  function highlightActiveFilters() {
      const filtersForm = document.querySelector('.filters-form');
      if (!filtersForm)
          return;
      const detailsList = filtersForm.querySelectorAll('details');
      for (const details of detailsList) {
          details.classList.toggle('filter-active', hasChangedFromDefault(details));
      }
      const checkboxFieldsets = filtersForm.querySelectorAll(':scope > fieldset');
      for (const fieldset of checkboxFieldsets) {
          fieldset.classList.toggle('filter-active', hasChangedFromDefault(fieldset));
      }
  }

  const version = `v${"3.4.1"}`;
  const homepage = "https://github.com/antonchungfrantisak/Google-Photos-Toolkit#readme";
  function htmlTemplatePrep(template) {
      return template.replace('%version%', version).replace('%homepage%', homepage);
  }
  function insertUi() {
      // For inserting HTML to work with Trusted Types
      const win = window;
      // Creating a second default policy throws, e.g. when another userscript already made one.
      if (win.trustedTypes && !win.trustedTypes.defaultPolicy) {
          win.trustedTypes.createPolicy('default', {
              createHTML: (s) => s,
          });
      }
      let buttonInsertLocation = '.J3TAe';
      if (window.location.href.includes('lockedfolder'))
          buttonInsertLocation = '.c9yG5b';
      document.querySelector(buttonInsertLocation)?.insertAdjacentHTML('afterbegin', htmlTemplatePrep(buttonHtml));
      document.body.insertAdjacentHTML('afterbegin', htmlTemplatePrep(gptkMainTemplate));
      const style = document.createElement('style');
      style.textContent = css;
      document.head.appendChild(style);
      baseListenersSetUp();
  }
  function showMainMenu() {
      const overlay = document.querySelector('.overlay');
      const gptk = document.getElementById('gptk');
      if (gptk)
          gptk.style.display = 'flex';
      if (overlay)
          overlay.style.display = 'block';
      document.body.style.overflow = 'hidden';
  }
  function hideMainMenu() {
      const overlay = document.querySelector('.overlay');
      const gptk = document.getElementById('gptk');
      if (gptk)
          gptk.style.display = 'none';
      if (overlay)
          overlay.style.display = 'none';
      document.body.style.overflow = 'visible';
  }
  function baseListenersSetUp() {
      document.addEventListener('change', updateUI);
      const gptkButton = document.getElementById('gptk-button');
      gptkButton?.addEventListener('click', showMainMenu);
      const exitMenuButton = document.querySelector('#hide');
      exitMenuButton?.addEventListener('click', hideMainMenu);
  }

  function addAlbums(albums) {
      function addAlbumsAsOptions(albums, albumSelects, addEmpty = false) {
          for (const albumSelect of albumSelects) {
              if (!albums?.length) {
                  const option = document.createElement('option');
                  option.textContent = 'No Albums';
                  option.value = '';
                  albumSelect.appendChild(option);
                  continue;
              }
              for (const album of albums) {
                  if (parseInt(String(album.itemCount ?? 0)) === 0 && !addEmpty)
                      continue;
                  const option = document.createElement('option');
                  option.value = album.mediaKey;
                  option.title = `Name: ${album.title}\nItems: ${album.itemCount}`;
                  option.textContent = album.title ?? '';
                  if (album.isShared)
                      option.classList.add('shared');
                  albumSelect.appendChild(option);
              }
          }
      }
      function emptySelects(albumSelects) {
          for (const albumSelect of albumSelects) {
              while (albumSelect.options.length > 0) {
                  albumSelect.remove(0);
              }
          }
          updateUI();
      }
      const albumSelectsMultiple = document.querySelectorAll('.albums-select[multiple]');
      const albumSelectsSingle = document.querySelectorAll('.dropdown.albums-select');
      const albumSelects = [...albumSelectsMultiple, ...albumSelectsSingle];
      emptySelects(albumSelects);
      for (const select of albumSelectsSingle) {
          const option = document.createElement('option');
          option.value = '';
          option.textContent = 'Select Album';
          select.appendChild(option);
      }
      addAlbumsAsOptions(albums, Array.from(albumSelectsSingle), true);
      addAlbumsAsOptions(albums, Array.from(albumSelectsMultiple), false);
  }

  const actions = [
      { elementId: 'toExistingAlbum', targetId: 'existingAlbum' },
      { elementId: 'toNewAlbum', targetId: 'newAlbumName' },
      { elementId: 'removeFromAlbum' },
      { elementId: 'toTrash' },
      { elementId: 'restoreTrash' },
      { elementId: 'toArchive' },
      { elementId: 'unArchive' },
      { elementId: 'toFavorite' },
      { elementId: 'unFavorite' },
      { elementId: 'lock' },
      { elementId: 'unLock' },
      { elementId: 'copyDescFromOther' },
      { elementId: 'setDateFromFilename' },
      { elementId: 'exportMetadata' },
  ];
  const destructiveActions = {
      setDateFromFilename: 'WARNING: This will overwrite the original photo dates. This action cannot be undone!',
  };
  function userConfirmation(action, filter, source) {
      function generateWarning(action, filter) {
          const filterDescription = generateFilterDescription(filter);
          const sourceLabel = document.querySelector('input[name="source"]:checked+label');
          const sourceHuman = sourceLabel?.textContent?.trim() ?? 'Unknown';
          const actionElement = document.getElementById(action.elementId);
          const warning = [];
          warning.push(`Account: ${windowGlobalData.account}`);
          warning.push(`\nSource: ${sourceHuman}`);
          warning.push(`\n${filterDescription}`);
          warning.push(`\nAction: ${actionElement?.title ?? action.elementId}`);
          const prep = getPrepAction(action.elementId, source);
          if (prep) {
              warning.push(`\n\nNOTE: All matching items will be ${prep.done} first, then this action is applied.`);
          }
          const destructiveWarning = destructiveActions[action.elementId];
          if (destructiveWarning) {
              warning.push(`\n\n${destructiveWarning}`);
          }
          return warning.join(' ');
      }
      const warning = generateWarning(action, filter);
      return window.confirm(`${warning}\nProceed?`);
  }
  async function runAction(actionId) {
      const action = actions.find((a) => a.elementId === actionId);
      if (!action)
          return;
      let targetAlbum;
      let newTargetAlbumName;
      if (actionId === 'toExistingAlbum') {
          const albumSelect = document.getElementById(action.targetId ?? '');
          const albumMediaKey = albumSelect?.value;
          const albums = getFromStorage('albums');
          targetAlbum = albums?.find((album) => album.mediaKey === albumMediaKey);
      }
      else {
          const nameInput = document.getElementById(action.targetId ?? '');
          newTargetAlbumName = nameInput?.value;
      }
      const sourceInput = document.querySelector('input[name="source"]:checked');
      const source = (sourceInput?.id ?? 'library');
      if (actionId === 'removeFromAlbum' && source !== 'albums') {
          log('Remove from album requires the Albums source', 'error');
          return;
      }
      const filtersForm = document.querySelector('.filters-form');
      if (filtersForm && !filtersForm.checkValidity()) {
          filtersForm.reportValidity();
          return;
      }
      // An empty batch size would process nothing and still report success.
      if (document.querySelector('.settings-form')?.checkValidity() === false) {
          log('Advanced Settings contain an empty or invalid number. Correct it or press Default.', 'error');
          return;
      }
      const filter = getFormData('.filters-form');
      const apiSettings = getFormData('.settings-form');
      if (!userConfirmation(action, filter, source))
          return;
      disableActionBar(true);
      const actionEl = document.getElementById(actionId);
      actionEl?.classList.add('running');
      await core.actionWithFilter(action, filter, source, targetAlbum, newTargetAlbumName, apiSettings);
      actionEl?.classList.remove('running');
      updateUI();
      showActionButtons();
  }
  function showExistingAlbumContainer() {
      const actionButtons = document.querySelector('.action-buttons');
      const existingContainer = document.querySelector('.to-existing-container');
      if (actionButtons)
          actionButtons.style.display = 'none';
      if (existingContainer)
          existingContainer.style.display = 'flex';
  }
  function showNewAlbumContainer() {
      const actionButtons = document.querySelector('.action-buttons');
      const newContainer = document.querySelector('.to-new-container');
      if (actionButtons)
          actionButtons.style.display = 'none';
      if (newContainer)
          newContainer.style.display = 'flex';
  }
  function showActionButtons() {
      const actionButtons = document.querySelector('.action-buttons');
      const existingContainer = document.querySelector('.to-existing-container');
      const newContainer = document.querySelector('.to-new-container');
      if (actionButtons)
          actionButtons.style.display = 'flex';
      if (existingContainer)
          existingContainer.style.display = 'none';
      if (newContainer)
          newContainer.style.display = 'none';
  }
  function actionsListenersSetUp() {
      for (const action of actions) {
          const actionElement = document.getElementById(action.elementId);
          if (!actionElement)
              continue;
          if (actionElement.type === 'button') {
              actionElement.addEventListener('click', (event) => {
                  event.preventDefault();
                  void runAction(actionElement.id);
              });
          }
          else if (actionElement.tagName.toLowerCase() === 'form') {
              actionElement.addEventListener('submit', (event) => {
                  event.preventDefault();
                  void runAction(actionElement.id);
              });
          }
      }
      const showExistingAlbumForm = document.querySelector('#showExistingAlbumForm');
      showExistingAlbumForm?.addEventListener('click', showExistingAlbumContainer);
      const showNewAlbumForm = document.querySelector('#showNewAlbumForm');
      showNewAlbumForm?.addEventListener('click', showNewAlbumContainer);
      const returnButtons = document.querySelectorAll('.return');
      for (const button of returnButtons) {
          button?.addEventListener('click', showActionButtons);
      }
  }

  function saveToStorage(key, value) {
      if (typeof localStorage !== 'undefined') {
          const userStorage = JSON.parse(localStorage.getItem(windowGlobalData.account) ?? '{}');
          userStorage[key] = value;
          localStorage.setItem(windowGlobalData.account, JSON.stringify(userStorage));
      }
  }

  function albumSelectsControlsSetUp() {
      const selectAllButtons = document.querySelectorAll('[name="selectAll"]');
      for (const selectAllButton of selectAllButtons) {
          selectAllButton?.addEventListener('click', selectAllAlbums);
      }
      const selectSharedButtons = document.querySelectorAll('[name="selectShared"]');
      for (const selectSharedButton of selectSharedButtons) {
          selectSharedButton?.addEventListener('click', selectSharedAlbums);
      }
      const selectNotSharedButtons = document.querySelectorAll('[name="selectNonShared"]');
      for (const selectNotSharedButton of selectNotSharedButtons) {
          selectNotSharedButton?.addEventListener('click', selectNotSharedAlbums);
      }
      const resetAlbumSelectionButtons = document.querySelectorAll('[name="resetAlbumSelection"]');
      for (const resetAlbumSelectionButton of resetAlbumSelectionButtons) {
          resetAlbumSelectionButton?.addEventListener('click', resetAlbumSelection);
      }
      const refreshAlbumsButtons = document.querySelectorAll('.refresh-albums');
      for (const refreshAlbumsButton of refreshAlbumsButtons) {
          refreshAlbumsButton?.addEventListener('click', () => void refreshAlbums());
      }
  }
  function selectAllAlbums() {
      const parent = this.parentNode?.parentNode;
      const closestSelect = parent?.querySelector('select');
      if (closestSelect) {
          for (const option of closestSelect.options) {
              if (option.value)
                  option.selected = true;
          }
      }
      updateUI();
  }
  function selectSharedAlbums() {
      const parent = this.parentNode?.parentNode;
      const closestSelect = parent?.querySelector('select');
      if (closestSelect) {
          for (const option of closestSelect.options) {
              if (option.value)
                  option.selected = option.classList.contains('shared');
          }
      }
      updateUI();
  }
  function selectNotSharedAlbums() {
      const parent = this.parentNode?.parentNode;
      const closestSelect = parent?.querySelector('select');
      if (closestSelect) {
          for (const option of closestSelect.options) {
              if (option.value)
                  option.selected = !option.classList.contains('shared');
          }
      }
      updateUI();
  }
  function resetAlbumSelection() {
      const parent = this.parentNode?.parentNode;
      const closestSelect = parent?.querySelector('select');
      if (closestSelect) {
          for (const option of closestSelect.options)
              option.selected = false;
      }
      updateUI();
  }
  async function refreshAlbums() {
      // Never take over the running flag of a task (or one that is still stopping).
      if (core.isBusy) {
          log('Albums can be refreshed once the current task has finished', 'error');
          return;
      }
      // Temporarily set process running to prevent concurrent actions
      core.isProcessRunning = true;
      try {
          const albums = await apiUtils.getAllAlbums();
          addAlbums(albums);
          saveToStorage('albums', albums);
          log('Albums Refreshed');
      }
      catch (e) {
          log(`Error refreshing albums ${String(e)}`, 'error');
      }
      core.isProcessRunning = false;
      updateUI();
  }

  function controlButtonsListeners() {
      const clearLogButton = document.getElementById('clearLog');
      clearLogButton?.addEventListener('click', clearLog);
      const stopProcessButton = document.getElementById('stopProcess');
      stopProcessButton?.addEventListener('click', stopProcess);
  }
  function clearLog() {
      const logContainer = document.getElementById('logArea');
      if (logContainer) {
          const logElements = Array.from(logContainer.childNodes);
          for (const logElement of logElements) {
              logElement.remove();
          }
      }
  }
  function stopProcess() {
      log('Stopping the process');
      core.isProcessRunning = false;
  }

  function advancedSettingsListenersSetUp() {
      const maxConcurrentSingleApiReqInput = document.querySelector('input[name="maxConcurrentSingleApiReq"]');
      const maxConcurrentBatchApiReqInput = document.querySelector('input[name="maxConcurrentBatchApiReq"]');
      const operationSizeInput = document.querySelector('input[name="operationSize"]');
      const lockedFolderOpSizeInput = document.querySelector('input[name="lockedFolderOpSize"]');
      const infoSizeInput = document.querySelector('input[name="infoSize"]');
      const defaultButton = document.querySelector('button[name="default"]');
      const settingsForm = document.querySelector('.settings-form');
      function saveApiSettings(event) {
          event.preventDefault();
          const userInputSettings = getFormData('.settings-form');
          saveToStorage('apiSettings', userInputSettings);
          log('Api settings saved');
      }
      function restoreApiDefaults() {
          saveToStorage('apiSettings', apiSettingsDefault);
          maxConcurrentSingleApiReqInput.value = String(apiSettingsDefault.maxConcurrentSingleApiReq);
          maxConcurrentBatchApiReqInput.value = String(apiSettingsDefault.maxConcurrentBatchApiReq);
          operationSizeInput.value = String(apiSettingsDefault.operationSize);
          lockedFolderOpSizeInput.value = String(apiSettingsDefault.lockedFolderOpSize);
          infoSizeInput.value = String(apiSettingsDefault.infoSize);
          log('Default api settings restored');
      }
      const restoredSettings = getFromStorage('apiSettings');
      maxConcurrentSingleApiReqInput.value =
          String(restoredSettings?.maxConcurrentSingleApiReq ?? apiSettingsDefault.maxConcurrentSingleApiReq);
      maxConcurrentBatchApiReqInput.value =
          String(restoredSettings?.maxConcurrentBatchApiReq ?? apiSettingsDefault.maxConcurrentBatchApiReq);
      operationSizeInput.value = String(restoredSettings?.operationSize ?? apiSettingsDefault.operationSize);
      lockedFolderOpSizeInput.value = String(restoredSettings?.lockedFolderOpSize ?? apiSettingsDefault.lockedFolderOpSize);
      infoSizeInput.value = String(restoredSettings?.infoSize ?? apiSettingsDefault.infoSize);
      settingsForm?.addEventListener('submit', saveApiSettings);
      defaultButton?.addEventListener('click', restoreApiDefaults);
  }

  function filterListenersSetUp() {
      function resetDateInput() {
          const parent = this.parentNode;
          const closestInput = parent?.querySelector('input');
          if (closestInput)
              closestInput.value = '';
          updateUI();
      }
      function toggleClicked() {
          this.classList.add('clicked');
          setTimeout(() => {
              this.classList.remove('clicked');
          }, 500);
      }
      function resetAllFilters() {
          const form = document.querySelector('.filters-form');
          form?.reset();
          updateUI();
      }
      const resetDateButtons = document.querySelectorAll('[name="dateReset"]');
      for (const resetButton of resetDateButtons) {
          resetButton?.addEventListener('click', resetDateInput);
      }
      const filterResetButton = document.querySelector('#filterResetButton');
      filterResetButton?.addEventListener('click', resetAllFilters);
      const dateResets = document.querySelectorAll('.date-reset');
      for (const reset of dateResets) {
          reset?.addEventListener('click', toggleClicked);
      }
  }

  function registerMenuCommand() {
      GM_registerMenuCommand('Open GPTK window', function () {
          showMainMenu();
      });
  }

  function initUI() {
      registerMenuCommand();
      insertUi();
      actionsListenersSetUp();
      filterListenersSetUp();
      controlButtonsListeners();
      albumSelectsControlsSetUp();
      advancedSettingsListenersSetUp();
      updateUI();
      const cachedAlbums = getFromStorage('albums');
      if (cachedAlbums) {
          log('Cached Albums Restored');
          addAlbums(cachedAlbums);
      }
      window.addEventListener('beforeunload', function (e) {
          if (unsafeWindow.gptkCore.isProcessRunning) {
              e.preventDefault();
          }
      });
  }

  initUI();

})();
