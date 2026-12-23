// Same o2i project and Google login as the Offer Sheet Maker.
// The publishable key is designed to be public. Never paste a secret / service_role key here.
window.ORDER_TEMPLATE_CONFIG = {
  O2I_URL: "https://chebtjqheqnrnjgbixza.supabase.co",
  O2I_PUBLISHABLE_KEY: "sb_publishable_rmCIzyRjDYjBG7m-0YNndQ_3djYPtTf",
  LOOKUP_URL: "https://chebtjqheqnrnjgbixza.supabase.co/functions/v1/order-template-lookup",
  // Send to Sheets + Pipeline (function sb-reorder-send in the OMS project). SEND_ON: false hides the button.
  SEND_URL: "https://hnujfsoqrhfiedztqvdm.supabase.co/functions/v1/sb-reorder-send",
  SEND_ON: false,
  DOMAIN: "usawholesalesupplies.com"
};
