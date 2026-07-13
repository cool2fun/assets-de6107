(function() {
  var _events = {};
  function EventEmitter() {
    this.on = function(ev, cb) { (_events[ev] = _events[ev] || []).push(cb); };
    this.emit = function(ev) { (_events[ev] || []).forEach(function(cb) { cb(); }); };
    this.off = function() {};
  }
  var bridge = new EventEmitter();
  bridge.advertisement = { showInterstitial: function(o) { if(o&&o.afterClose) o.afterClose(true); return Promise.resolve(); }, showRewarded: function(o) { if(o&&o.afterClose) o.afterClose(true); return Promise.resolve(); } };
  bridge.game = { start: function(){}, stop: function(){} };
  bridge.player = { getId: function(){ return Promise.resolve("local"); } };
  bridge.platform = { id: "mock", language: "en", sdk: "mock" };
  bridge.initialize = function() { return Promise.resolve(); };
  window.bridge = bridge;
})();
