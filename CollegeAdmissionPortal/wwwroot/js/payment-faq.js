// JavaScript to handle the Payment FAQ popup

document.addEventListener("DOMContentLoaded", function () {
    // Get reference to the Payment FAQ button
    const faqButton = document.querySelector('a.btn.btn-outline-primary');

    // Create modal element for FAQ
    const faqModalContainer = document.createElement('div');
    faqModalContainer.className = 'modal fade';
    faqModalContainer.id = 'paymentFaqModal';
    faqModalContainer.tabIndex = '-1';
    faqModalContainer.setAttribute('aria-labelledby', 'paymentFaqModalLabel');
    faqModalContainer.setAttribute('aria-hidden', 'true');

    faqModalContainer.innerHTML = `
    <div class="modal-dialog modal-dialog-scrollable modal-lg">
      <div class="modal-content">
        <div class="modal-header bg-primary text-white">
          <h5 class="modal-title" id="paymentFaqModalLabel">
            <i class="fas fa-question-circle me-2"></i>Payment FAQ
          </h5>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <div class="accordion" id="faqAccordion">
            <!-- Payment Methods -->
            <div class="accordion-item">
              <h2 class="accordion-header" id="headingOne">
                <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                  <i class="fas fa-credit-card me-2"></i>Payment Methods
                </button>
              </h2>
              <div id="collapseOne" class="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                  <h6>What payment methods are accepted?</h6>
                  <p>We accept the following payment methods:</p>
                  <ul>
                    <li>Credit Cards (Visa, MasterCard, American Express)</li>
                    <li>Debit Cards</li>
                    <li>UPI Payments (Google Pay, PhonePe, Paytm, etc.)</li>
                    <li>Net Banking (All major Indian banks)</li>
                    <li>Bank Transfer (NEFT/RTGS/IMPS)</li>
                  </ul>
                  
                  <h6>Is there any transaction fee for online payments?</h6>
                  <p>We do not charge any additional fee for online payments. However, your bank or payment provider might have their own transaction charges. Please check with them for details.</p>
                  
                  <h6>Can I pay my fees in installments?</h6>
                  <p>Yes, the college offers a semester-wise installment payment option. For more information on installment plans, please contact the college finance office.</p>
                </div>
              </div>
            </div>
            
            <!-- Payment Security -->
            <div class="accordion-item">
              <h2 class="accordion-header" id="headingTwo">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                  <i class="fas fa-shield-alt me-2"></i>Payment Security
                </button>
              </h2>
              <div id="collapseTwo" class="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                  <h6>Is it safe to make payments through this portal?</h6>
                  <p>Yes, all payment transactions are processed through secure payment gateways that use industry-standard encryption technologies. Your payment information is not stored on our servers.</p>
                  
                  <h6>What security measures are in place to protect my payment information?</h6>
                  <p>We implement the following security measures:</p>
                  <ul>
                    <li>SSL encryption for all transactions</li>
                    <li>PCI DSS compliant payment gateway</li>
                    <li>Two-factor authentication for account access</li>
                    <li>Regular security audits</li>
                  </ul>
                  
                  <h6>What should I do if I notice an unauthorized transaction?</h6>
                  <p>If you notice any unauthorized transaction, please contact our finance department immediately at <strong>finance@collegeportal.edu</strong> or call <strong>(123) 456-7890</strong>.</p>
                </div>
              </div>
            </div>
            
            <!-- Payment Receipts -->
            <div class="accordion-item">
              <h2 class="accordion-header" id="headingThree">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                  <i class="fas fa-file-invoice me-2"></i>Receipts & Statements
                </button>
              </h2>
              <div id="collapseThree" class="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                  <h6>How do I get a receipt for my payment?</h6>
                  <p>After a successful payment, a digital receipt is automatically generated and can be accessed from your transaction history. You can download or print this receipt at any time.</p>
                  
                  <h6>Can I get a consolidated statement of all my fee payments?</h6>
                  <p>Yes, you can download a consolidated statement of all your fee transactions by clicking on the "Download Statement" button on the transactions page.</p>
                  
                  <h6>Are these digital receipts valid for tax purposes?</h6>
                  <p>Yes, the digital receipts generated through our portal are valid for tax purposes and include all necessary information required for tax documentation.</p>
                  
                  <h6>I need a physically signed receipt. How can I get one?</h6>
                  <p>If you require a physically signed receipt, please visit the college finance office with your digital receipt, and they will provide you with a signed copy.</p>
                </div>
              </div>
            </div>
            
            <!-- Refunds & Cancellations -->
            <div class="accordion-item">
              <h2 class="accordion-header" id="headingFour">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                  <i class="fas fa-undo me-2"></i>Refunds & Cancellations
                </button>
              </h2>
              <div id="collapseFour" class="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                  <h6>What is the refund policy?</h6>
                  <p>The refund policy depends on the fee type and timing of the withdrawal or cancellation:</p>
                  <ul>
                    <li><strong>Application Fees:</strong> Non-refundable</li>
                    <li><strong>Tuition Fees:</strong> Refundable as per the following schedule:
                      <ul>
                        <li>Before semester start: 90% refund</li>
                        <li>Within first week: 75% refund</li>
                        <li>Within first month: 50% refund</li>
                        <li>After first month: No refund</li>
                      </ul>
                    </li>
                    <li><strong>Hostel & Accommodation Fees:</strong> Prorated refund based on used duration</li>
                  </ul>
                  
                  <h6>How long does it take to process a refund?</h6>
                  <p>Refunds typically take 7-14 business days to process and appear in your account, depending on your bank's policies.</p>
                  
                  <h6>How do I request a refund?</h6>
                  <p>To request a refund, please fill out the refund request form available at the college finance office or download it from the college website. Submit the completed form along with necessary documentation.</p>
                </div>
              </div>
            </div>
            
            <!-- Failed Transactions -->
            <div class="accordion-item">
              <h2 class="accordion-header" id="headingFive">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                  <i class="fas fa-exclamation-triangle me-2"></i>Failed Transactions
                </button>
              </h2>
              <div id="collapseFive" class="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                  <h6>Money was deducted from my account, but the payment shows as failed. What should I do?</h6>
                  <p>If your payment was deducted but shows as failed, please don't worry. In most cases, the amount will be automatically refunded to your account within 5-7 business days. If you don't receive the refund after 7 days, please contact our finance department with the transaction details.</p>
                  
                  <h6>I'm facing issues while making a payment. What could be the reason?</h6>
                  <p>Payment issues could occur due to several reasons:</p>
                  <ul>
                    <li>Insufficient funds in your account</li>
                    <li>Daily transaction limit exceeded</li>
                    <li>Internet connection issues</li>
                    <li>Bank server downtime</li>
                    <li>Payment gateway technical issues</li>
                  </ul>
                  <p>Try again after some time or use an alternative payment method.</p>
                  
                  <h6>How can I check the status of my payment?</h6>
                  <p>You can check the status of your payment in the "My Fee Transactions" section of your portal dashboard. Each transaction will show one of the following statuses: Paid, Pending, or Failed.</p>
                </div>
              </div>
            </div>
            
            <!-- Contact Information -->
            <div class="accordion-item">
              <h2 class="accordion-header" id="headingSix">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                  <i class="fas fa-headset me-2"></i>Support & Contact
                </button>
              </h2>
              <div id="collapseSix" class="accordion-collapse collapse" aria-labelledby="headingSix" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                  <h6>Who should I contact for payment-related queries?</h6>
                  <p>For any payment-related queries, you can contact:</p>
                  <address>
                    <strong>Finance Department</strong><br>
                    Email: finance@collegeportal.edu<br>
                    Phone: (123) 456-7890<br>
                    Working Hours: Monday to Friday, 9:00 AM to 5:00 PM
                  </address>
                  
                  <h6>What information should I provide when reporting a payment issue?</h6>
                  <p>When reporting a payment issue, please provide the following information:</p>
                  <ul>
                    <li>Your student ID</li>
                    <li>Transaction ID (if available)</li>
                    <li>Date and time of the transaction</li>
                    <li>Amount paid</li>
                    <li>Payment method used</li>
                    <li>Error message received (if any)</li>
                    <li>Screenshot of the issue (if available)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          <a href="mailto:finance@collegeportal.edu" class="btn btn-primary">
            <i class="fas fa-envelope me-1"></i> Email Support
          </a>
        </div>
      </div>
    </div>
  `;

    // Append modal to body
    document.body.appendChild(faqModalContainer);

    // Get the modal instance using Bootstrap
    const paymentFaqModal = new bootstrap.Modal(document.getElementById('paymentFaqModal'));

    // Payment FAQ link click handler
    faqButton.addEventListener('click', function (e) {
        e.preventDefault();
        paymentFaqModal.show();
    });

    // Also handle Contact Support button
    const supportButton = document.querySelector('a.btn.btn-outline-info');
    supportButton.addEventListener('click', function (e) {
        e.preventDefault();
        // You can either open email client directly or show a contact form
        window.location.href = 'mailto:support@collegeportal.edu?subject=Payment%20Support%20Request';
    });
});