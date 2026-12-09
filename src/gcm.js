window.dataLayer = window.dataLayer || []
function gtag() {
  // biome-ignore lint/complexity/noArguments: arguments is fine here.
  window.dataLayer.push(arguments)
}
gtag("consent", "default", {
  ad_user_data: "granted",
  ad_personalization: "granted",
  ad_storage: "granted",
  analytics_storage: "granted",
})

console.warn(
  "f3cc/gcm.js is deprecated and will be removed; paste the consent defaults " +
    "snippet from https://feincms3-cookiecontrol.readthedocs.io/en/latest/developers/consent-mode.html into the script instead.",
)
