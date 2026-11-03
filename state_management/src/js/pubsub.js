// publish-subsribe pattern
// allows other parts of app to subscribe to named events.
// part of app can publish events with some sort of payload.

export default class PubSub {
    constructor() {
        this.events = {};
    }
    subscribe(event, callback) {
        let self = this;
        if (!self.events.hasOwnProperty(event)) {
            self.events[event] = [];
        }
        return self.events[event].push(callback);
    }
    publish(event, data = {}) {
        let self = this;
        if(!self.events.hasOwnProperty(event)) {
            return [];
        }
        return self.events[event].map(callback => callback(data))
    }
}
