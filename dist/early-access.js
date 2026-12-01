// Standalone component: the original React source is not included in this repo.
// Keep this UI local only: no requests, storage, analytics, or email delivery.
class StradixEarlyAccess extends HTMLElement {
  connectedCallback() {
    if (this.querySelector('form')) return;

    this.innerHTML = `
      <section id="waitlist" class="early-access" aria-labelledby="early-access-title">
        <div class="early-access-panel">
          <div class="early-access-copy">
            <span class="kicker">Coming soon · private alpha</span>
            <h2 id="early-access-title">Less firefighting.<br><span>More shipping.</span></h2>
            <p>Meet the autonomous agent that keeps your CI green. Get a first look at what we're building.</p>
            <div class="early-access-detail"><span aria-hidden="true">↗</span> Built for teams who would rather ship.</div>
          </div>
          <div class="early-access-card">
            <div class="early-access-form-view">
              <h3>Get early access</h3>
              <p class="early-access-intro">A little about you. A new way to build.</p>
              <form aria-label="Get early access" aria-describedby="early-access-note">
                <label for="early-access-name">Full name</label>
                <input id="early-access-name" name="name" type="text" autocomplete="name" placeholder="Your name" required maxlength="100">
                <label for="early-access-email">Email address</label>
                <input id="early-access-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required maxlength="254">
                <label for="early-access-country">Country or region</label>
                <select id="early-access-country" name="country" autocomplete="country" required>
                  <option value="" disabled selected>Select your country or region</option>
                </select>
                <button type="submit" class="early-access-submit" data-cursor="hover">Get early access <span aria-hidden="true">↗</span></button>
                <p id="early-access-note" class="early-access-note">Preview only — your details aren't saved or sent.</p>
              </form>
            </div>
            <div class="early-access-success" hidden>
              <div class="early-access-check" aria-hidden="true">✓</div>
              <h3 tabindex="-1">Thanks for your interest!</h3>
              <p>This is a preview of early access. Your details haven't been saved, and no email will be sent.</p>
              <button type="button" class="early-access-reset" data-cursor="hover">Back to form <span aria-hidden="true">↗</span></button>
            </div>
          </div>
        </div>
      </section>`;

    const codes = 'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
    const names = new Intl.DisplayNames(['en'], { type: 'region' });
    const country = this.querySelector('select');
    codes.map(code => ({ code, name: names.of(code) }))
      .sort((a, b) => a.name.localeCompare(b.name, 'en'))
      .forEach(({ code, name }) => country.add(new Option(name, code)));

    const form = this.querySelector('form');
    const name = this.querySelector('[name="name"]');
    const formView = this.querySelector('.early-access-form-view');
    const success = this.querySelector('.early-access-success');

    name.addEventListener('input', () => name.setCustomValidity(''));
    form.addEventListener('submit', event => {
      event.preventDefault();
      name.setCustomValidity(name.value.trim() ? '' : 'Please enter your name.');
      if (!form.reportValidity()) return;
      form.reset();
      formView.hidden = true;
      success.hidden = false;
      success.querySelector('h3').focus({ preventScroll: true });
    });

    this.querySelector('.early-access-reset').addEventListener('click', () => {
      success.hidden = true;
      formView.hidden = false;
      name.focus({ preventScroll: true });
    });
  }
}

customElements.define('stradix-early-access', StradixEarlyAccess);
