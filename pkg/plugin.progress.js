
;(function ( $, window, document, undefined ) {

    var pluginName = 'beer-progress',
        _search = '.waxed-beer-progress',
        _api = [],
        defaults = {
            propertyName: "value"
        },
        inited = false
        ;

    function Instance(pluggable,element,dd){
      var that = this;
      this.pluggable = pluggable;
      this.element = element;
      this.o = element;
      this.t = pluginName;
      this.dd = dd;
      this.name = '';
      this.progress = 0;
      this.interval = 500;
      this.cfg = {
      };

      this.startProgress = function() {
        if (typeof(that.pbinterval) == "undefined") {
          that.progress = 0;
          that.pbinterval = setInterval(() => {
              that.progress += 5;
              //if (pb) pb.value = Math.min(100, progress);
              that.onProgress();
              if (that.progress>99) {
                  clearInterval(that.pbinterval);
                  delete that.pbinterval;

                  if ((typeof(that.dd.url)=='string')&&(typeof(that.dd.action)=='string')) {
                    this.onDone();
                  };
                  //rb.click();
              };
          }, this.interval);
        };

      },

      this.onProgress = function() {
        $(that.element).val(Math.min(100, that.progress));
      },

      this.onDone=function(){
        var data = {
          action: that.dd.action
        };
        const reserved = ['url', 'action', 'interval'];
        for (var x in that.dd) {
          if (reserved.includes(x)) continue;
          if (x.indexOf('plugin_') === 0) continue;
          data[x] = that.dd[x];
        };
        this.pluggable.sendData(data, this.dd.url, this);
      },

      this.invalidate = function(RECORD){

      },

      this.setRecord = function(RECORD){
        if (typeof that.dd.name == 'undefined') return;
        var rec = that.pluggable.getvar(that.dd.name, RECORD);

      },

      this.free = function() {
        if (typeof(that.pbinterval) != "undefined") {
          clearInterval(that.pbinterval);
          delete that.pbinterval;
        };
      },

      this.init=function() {

        if (typeof this.dd.interval != 'undefined') {
          var i = parseInt(this.dd.interval);
          if (i>0) this.interval = i;
        }

        if ($(that.element).hasClass('auto')) this.startProgress();

      },
      this._init_();
    }

    $.waxxx(pluginName, _search, Instance, _api);


})( jQuery, window, document );
/*--*/
//# sourceURL: /js/jam/boilerplate/plugin.js
