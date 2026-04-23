package rules.validation

class ClaimValidation {
  static function validate(claim : Claim) {
    // Rule: Damage Description is mandatory if loss cause is 'Fire'
    if (claim.LossCause == LossCause.TC_FIRE and claim.Description == null) {
      claim.rejectField("Description", "newloss", "Fire claims require a detailed description.", null, null)
    }

    // Rule: Loss Date cannot be before Policy effective date
    if (claim.LossDate < claim.Policy.EffectiveDate) {
      claim.reject("newloss", "The loss date is outside the policy period.", null, null)
    }
  }
}