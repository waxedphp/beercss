
;(function ( $, window, document, undefined ) {

    var pluginName = 'beer-datepicker',
        _search = '.waxed-beer-datepicker',
        _api = [],
        defaults = {
            propertyName: "value"
        },
        inited = false
        ;
    // = 'input[type="date"], .js-datepicker'
    function initDateAutoSubmit(selector) {
        $(selector).off('change.beerdate').on('change.beerdate', function () {
            const $input = $(this);
            if (!$input.val()) return;
            const $form = $input.closest('form');
            if (!$form.length) return;
            const form = $form[0];
            form.requestSubmit ? form.requestSubmit() : $form.trigger('submit');
        });

        if ($.fn.datepicker && $.datepicker) {
            $(selector).filter('.js-datepicker').datepicker({
                onSelect: function () {
                    $(this).trigger('change');
                }
            });
        }
    }

    function Instance(pluggable,element,dd){
      var that = this;
      this.pluggable = pluggable;
      this.element = element;
      this.o = element;
      this.t = pluginName;
      this.dd = dd;
      this.name = '';
      this.cfg = {
      };

      this.invalidate = function(RECORD){

      },

      this.setRecord = function(RECORD){
        if (typeof that.dd.name == 'undefined') return;
        var rec = that.pluggable.getvar(that.dd.name, RECORD);

      },

      this.free = function() {

      },

      this.init=function() {

        if ($(that.element).hasClass('autosubmit')) initDateAutoSubmit(that.element);

      },
      this._init_();
    }

    $.waxxx(pluginName, _search, Instance, _api);


})( jQuery, window, document );
/*--*/
//# sourceURL: /js/jam/boilerplate/plugin.js
