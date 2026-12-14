import { LightningElement, api, track } from "lwc";

/**
 * Company page of the clubMembership wizard.
 * Page name (registry key, Plan, Rules, saved answers): ClubMembershipCompany
 */
export default class ClubMembershipCompany extends LightningElement {
  // ===== PART 1: what the wizard gives the page. WIZARD-MAKER: don't change =====
  @api wizardId;
  @api title;
  @api page;
  @api l;
  /** The wizard's texts (Custom Labels), in the user's language: this._l.<label name> */
  get _l() {
    return this.l || {};
  }
  @api wizardType;
  @api currentId;
  @api state;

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

  @api readOnly;
  /** Read-only fields: every field of a locked wizard (only looked at) */
  get _readOnly() {
    return this.readOnly || {};
  }
  @api visible;
  @api hints;
  @api patterns;
  @api messages;
  // WIZARD-MAKER optional: uncomment when the HTML uses hint / pattern / message / hidden
  // get _visible() { return this.visible || {}; }
  // get _hints() { return this.hints || {}; }
  // get _patterns() { return this.patterns || {}; }
  // get _messages() { return this.messages || {}; }

  // ===== PART 2: this page's own things. WIZARD-MAKER: edit here =====
  // One key per field (name="..." in the HTML). The values are saved in model.ClubMembershipCompany.
  @track data = {
    company: null,
    companyName: null,
    contactPerson: null,
    contactPersonName: null,
    partnerClub: null,
    partnerClubName: null,
    bigClient: null,
    bigClientName: null,
    referredBy: null,
    referredByName: null,
    vatNumber: null
  };

  /** "Company": saves the record Id and its name (the name shows the choice again after Back) */
  companySelected(event) {
    const { selectedId, selectedName } = event.detail;
    this.data.company = selectedId || null;
    this.data.companyName = selectedName || null;
    this.dispatchPageChange("company");
  }

  /** "Contact Person": saves the record Id and its name (the name shows the choice again after Back) */
  contactPersonSelected(event) {
    const { selectedId, selectedName } = event.detail;
    this.data.contactPerson = selectedId || null;
    this.data.contactPersonName = selectedName || null;
    this.dispatchPageChange("contactPerson");
  }

  /** The "Contact Person" lookup only offers records that match this answer ("Company"). It is :arg0 in Smart_Lookup_Setting.ClubMembership_ContactPerson. */
  get contactPersonArg0() {
    return this.data.company ?? undefined;
  }

  /** The "Contact Person" lookup waits until the answer it depends on is given. */
  get contactPersonDisabled() {
    return this.contactPersonArg0 === undefined;
  }

  /** "Partner Club": saves the record Id and its name (the name shows the choice again after Back) */
  partnerClubSelected(event) {
    const { selectedId, selectedName } = event.detail;
    this.data.partnerClub = selectedId || null;
    this.data.partnerClubName = selectedName || null;
    this.dispatchPageChange("partnerClub");
  }

  /** "Big Client": saves the record Id and its name (the name shows the choice again after Back) */
  bigClientSelected(event) {
    const { selectedId, selectedName } = event.detail;
    this.data.bigClient = selectedId || null;
    this.data.bigClientName = selectedName || null;
    this.dispatchPageChange("bigClient");
  }

  /** "Referred By": saves the record Id and its name (the name shows the choice again after Back) */
  referredBySelected(event) {
    const { selectedId, selectedName } = event.detail;
    this.data.referredBy = selectedId || null;
    this.data.referredByName = selectedName || null;
    this.dispatchPageChange("referredBy");
  }

  // WIZARD-MAKER examples: uncomment and adapt what you need.
  //
  // Show a field only when another field has a certain value ("npm run make page" → add fields
  // does this for you). The condition is written once, in prolet__Rules__c:
  // Rules: "if (myChoice='other')":      { "required": ["otherDetails"] },
  //        "if (not(myChoice='other'))": { "hidden":   ["otherDetails"] }
  // HTML:  <template lwc:if={showOtherDetails}> …the field… </template>
  // get showOtherDetails() {
  //   return this.visible?.otherDetails !== false;
  // }
  //
  // Read an answer from another page (use that page's name from the registry):
  // get answerFromOtherPage() {
  //   return this.model?.OtherPageName?.someField;
  // }
  //
  // Today as "YYYY-MM-DD", e.g. min={today} on a date field to block past dates:
  // get today() {
  //   return new Date().toISOString().slice(0, 10);
  // }

  // ===== PART 3: talking to the wizard. WIZARD-MAKER: don't change =====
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
