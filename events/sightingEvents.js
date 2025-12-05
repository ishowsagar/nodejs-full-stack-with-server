import eventEmitter from "node:events";
import { createAlert } from "../utils.js/createAlert.js";

/*
Challenge 1✅
1. Create and export a new instance of EventEmitter called ‘sightingEvents’.
2. Register the listener function when an event called ‘sighting-added’ is detected. 
*/
//  todo - create new inst, -->
export const sightingEvents = new eventEmitter();
// *.emit method on that inst  ->
// sightingEvents.emit("sighting=added");
// * pass name to refer --> for .on method which will fire event -> which log details to console,
// * takes --> name of event that gonna emit, what will it do when emitted through a cb fnc
sightingEvents.on("sighting-added", createAlert);
