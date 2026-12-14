import { LightningElement, api, track } from "lwc";

export default class VacationDetails extends LightningElement {
  // ===== PART 1: what the wizard gives the page (same on every page) =====
  @api wizardId;
  @api title;
  @api page;
  @api l;
  @api wizardType;
  @api currentId;
  @api patterns;
  @api readOnly;
  /** Read-only fields: every field of a locked wizard (only looked at) */
  get _readOnly() {
    return this.readOnly || {};
  }
  @api visible;
  @api hints;

  _model;
  @api get model() {
    return this._model;
  }
  set model(val) {
    this._model = val;
    const pageModel = val ? val[this.page] : null;
    if (pageModel) {
      Object.keys(pageModel).forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(this.data, key)) {
          this.data[key] = pageModel[key];
        }
      });
    }
  }

  _required;
  @api get required() {
    return this._required || {};
  }
  set required(val) {
    this._required = val;
  }

  _errors;
  @api get errors() {
    return this._errors || {};
  }
  set errors(val) {
    this._errors = val;
  }

  // ===== PART 2: this page's own things (the only part that changes) =====
  @track data = {
    startDate: null,
    endDate: null,
    type: null,
    comment: null
  };

  get typeOptions() {
    return [
      { label: "Paid leave", value: "paid" },
      { label: "Unpaid leave", value: "unpaid" },
      { label: "Sick leave", value: "sick" }
    ];
  }

  // ===== PART 3: talking to the wizard (same on every page) =====
  changeHandler(event) {
    const name = event.detail?.name || event.currentTarget.dataset.name;
    const value = event.detail.value ?? event.detail.checked ?? null;
    this.data[name] = value;
    this.dispatchPageChange(name);
  }

  @api processChange() {}

  @api handlePage(dir) {
    this.dispatchPageChange(dir);
  }

  dispatchPageChange(action) {
    this.dispatchEvent(
      new CustomEvent("pagechange", {
        detail: { direction: action, pageModel: { ...this.data } }
      })
    );
  }
}
