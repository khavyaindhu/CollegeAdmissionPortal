// JavaScript to handle the Terms of Service and Privacy Policy links

document.addEventListener("DOMContentLoaded", function () {
    // Get references to the link elements
    const termsLink = document.querySelector('a[href="#"]');
    const privacyLink = document.querySelectorAll('a[href="#"]')[1];

    // Create modal elements
    const modalContainer = document.createElement('div');
    modalContainer.className = 'modal fade';
    modalContainer.id = 'policyModal';
    modalContainer.tabIndex = '-1';
    modalContainer.setAttribute('aria-labelledby', 'policyModalLabel');
    modalContainer.setAttribute('aria-hidden', 'true');

    modalContainer.innerHTML = `
    <div class="modal-dialog modal-dialog-scrollable modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="policyModalLabel">Terms of Service</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <!-- Content will be loaded here -->
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        </div>
      </div>
    </div>
  `;

    // Append modal to body
    document.body.appendChild(modalContainer);

    // Get the modal instance using Bootstrap
    const policyModal = new bootstrap.Modal(document.getElementById('policyModal'));
    const modalTitle = document.getElementById('policyModalLabel');
    const modalBody = document.querySelector('#policyModal .modal-body');

    // Terms of Service link click handler
    termsLink.addEventListener('click', function (e) {
        e.preventDefault();
        modalTitle.textContent = 'Terms of Service';
        modalBody.innerHTML = `
      <h2>Terms of Service for College Admission Portal</h2>
      <p><strong>Last Updated: May 17, 2025</strong></p>
      
      <p>Welcome to the College Admission Portal. Please read these Terms of Service ("Terms") carefully before using our website and services.</p>
      
      <h3>1. Agreement to Terms</h3>
      <p>By accessing or using the College Admission Portal ("Portal"), you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the Portal.</p>
      
      <h3>2. Description of Service</h3>
      <p>The College Admission Portal provides a platform for prospective students to:</p>
      <ul>
        <li>Create and manage user accounts</li>
        <li>Submit college applications</li>
        <li>Upload supporting documents</li>
        <li>Track application status</li>
        <li>Communicate with college admissions representatives</li>
        <li>Access admission decisions</li>
      </ul>
      
      <h3>3. User Accounts</h3>
      <h4>3.1 Registration</h4>
      <p>To use certain features of our Portal, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.</p>
      
      <h4>3.2 Account Security</h4>
      <p>You are responsible for safeguarding your password and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.</p>
      
      <h4>3.3 Account Termination</h4>
      <p>We reserve the right to suspend or terminate your account if any information provided during registration or thereafter proves to be inaccurate, not current, or incomplete.</p>
      
      <h3>4. User Conduct</h3>
      <p>You agree not to:</p>
      <ul>
        <li>Use the Portal for any illegal purpose or in violation of any local, state, national, or international law</li>
        <li>Submit false or misleading information in your application materials</li>
        <li>Interfere with or disrupt the operation of the Portal or servers</li>
        <li>Attempt to gain unauthorized access to any portion of the Portal</li>
        <li>Use automated means to access the Portal</li>
        <li>Share your account credentials with others</li>
      </ul>
      
      <h3>5. Application Submissions</h3>
      <h4>5.1 Accuracy of Information</h4>
      <p>You are solely responsible for the accuracy and completeness of all information and materials submitted through the Portal.</p>
      
      <h4>5.2 Ownership of Materials</h4>
      <p>You retain ownership of all materials you submit through the Portal. However, by submitting materials, you grant us a non-exclusive, royalty-free license to use, reproduce, and store your submitted materials for the purpose of processing your application.</p>
      
      <h3>6. Privacy</h3>
      <p>Our Privacy Policy, which is incorporated into these Terms by reference, explains how we collect, use, and disclose information about you.</p>
      
      <h3>7. Intellectual Property</h3>
      <h4>7.1 Portal Content</h4>
      <p>All content on the Portal, including text, graphics, logos, and software, is the property of the College Admission Portal or its content suppliers and is protected by copyright and other intellectual property laws.</p>
      
      <h4>7.2 Limited License</h4>
      <p>We grant you a limited, non-exclusive, non-transferable license to access and use the Portal for your personal, non-commercial purposes.</p>
      
      <h3>8. Disclaimer of Warranties</h3>
      <p>THE PORTAL IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. WE EXPRESSLY DISCLAIM ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>
      
      <h3>9. Limitation of Liability</h3>
      <p>IN NO EVENT SHALL WE BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM YOUR ACCESS TO OR USE OF OR INABILITY TO ACCESS OR USE THE PORTAL.</p>
      
      <h3>10. Indemnification</h3>
      <p>You agree to defend, indemnify, and hold harmless the College Admission Portal, its affiliates, and their respective officers, directors, employees, and agents from and against any claims, liabilities, damages, losses, and expenses, including without limitation reasonable attorney's fees and costs, arising out of or in any way connected with your access to or use of the Portal.</p>
      
      <h3>11. Modifications to the Terms</h3>
      <p>We reserve the right to modify these Terms at any time. We will provide notice of any material changes by posting the updated Terms on this page. Your continued use of the Portal after such modifications will constitute your acknowledgment of the modified Terms.</p>
      
      <h3>12. Governing Law and Jurisdiction</h3>
      <p>These Terms shall be governed by and construed in accordance with the laws of [Your State/Country], without regard to its conflict of law provisions. You agree to submit to the personal jurisdiction of the courts located within [Your County/City] for the resolution of any disputes.</p>
      
      <h3>13. Contact Information</h3>
      <p>If you have any questions about these Terms, please contact us at:</p>
      <ul>
        <li>Email: admissions@collegeportal.edu</li>
        <li>Phone: (123) 456-7890</li>
        <li>Address: 123 University Way, College Town, ST 12345</li>
      </ul>
      
      <h3>14. Severability</h3>
      <p>If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.</p>
      
      <h3>15. Entire Agreement</h3>
      <p>These Terms constitute the entire agreement between you and the College Admission Portal regarding your use of the Portal and supersede all prior and contemporaneous written or oral agreements between you and the College Admission Portal.</p>
      
      <h3>16. Waiver</h3>
      <p>Our failure to exercise or enforce any right or provision of these Terms shall not operate as a waiver of such right or provision.</p>
      
      <p>By using the College Admission Portal, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.</p>
    `;
        policyModal.show();
    });

    // Privacy Policy link click handler
    privacyLink.addEventListener('click', function (e) {
        e.preventDefault();
        modalTitle.textContent = 'Privacy Policy';
        modalBody.innerHTML = `
      <h2>Privacy Policy for College Admission Portal</h2>
      <p><strong>Last Updated: May 17, 2025</strong></p>
      
      <p>This Privacy Policy describes how the College Admission Portal ("we", "us", or "our") collects, uses, and discloses your information when you use our website and services.</p>
      
      <h3>1. Information We Collect</h3>
      <h4>1.1 Personal Information</h4>
      <p>We collect information that identifies, relates to, describes, or could reasonably be linked to you, including:</p>
      <ul>
        <li>Contact information (name, email address, phone number, mailing address)</li>
        <li>Academic information (transcripts, test scores, educational history)</li>
        <li>Demographic information (date of birth, gender, nationality)</li>
        <li>Authentication information (password, security questions)</li>
        <li>Payment information (when applicable for application fees)</li>
      </ul>
      
      <h4>1.2 Usage Data</h4>
      <p>We automatically collect certain information when you visit our Portal:</p>
      <ul>
        <li>IP address and device identifiers</li>
        <li>Browser type and settings</li>
        <li>Operating system</li>
        <li>Referring websites</li>
        <li>Date and time of access</li>
        <li>Pages viewed and features used</li>
        <li>Actions taken within the Portal</li>
      </ul>
      
      <h4>1.3 Cookies and Similar Technologies</h4>
      <p>We use cookies and similar tracking technologies to collect information about your browsing activities. You can control cookies through your browser settings.</p>
      
      <h3>2. How We Use Your Information</h3>
      <p>We use your information for the following purposes:</p>
      <ul>
        <li>Process your college application</li>
        <li>Create and manage your user account</li>
        <li>Communicate with you about your application status</li>
        <li>Improve and optimize our Portal</li>
        <li>Ensure the security of our services</li>
        <li>Comply with legal obligations</li>
      </ul>
      
      <h3>3. How We Share Your Information</h3>
      <h4>3.1 With Educational Institutions</h4>
      <p>With your consent, we share your application materials and personal information with the educational institutions to which you apply.</p>
      
      <h4>3.2 Service Providers</h4>
      <p>We may share your information with third-party service providers who perform services on our behalf, such as hosting, data analysis, payment processing, and customer service.</p>
      
      <h4>3.3 Legal Requirements</h4>
      <p>We may disclose your information if required to do so by law or in response to valid requests by public authorities.</p>
      
      <h3>4. Data Security</h3>
      <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
      
      <h3>5. Data Retention</h3>
      <p>We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.</p>
      
      <h3>6. Your Rights</h3>
      <p>Depending on your location, you may have the following rights regarding your personal information:</p>
      <ul>
        <li>Access your personal information</li>
        <li>Correct inaccurate information</li>
        <li>Delete your personal information</li>
        <li>Object to or restrict processing of your information</li>
        <li>Data portability</li>
        <li>Withdraw consent</li>
      </ul>
      
      <p>To exercise these rights, please contact us using the information provided in Section 10.</p>
      
      <h3>7. Children's Privacy</h3>
      <p>Our Portal is not intended for children under the age of 16. We do not knowingly collect personal information from children under 16. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.</p>
      
      <h3>8. International Data Transfers</h3>
      <p>Your information may be transferred to and processed in countries other than the country in which you reside. These countries may have different data protection laws.</p>
      
      <h3>9. Changes to This Privacy Policy</h3>
      <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.</p>
      
      <h3>10. Contact Us</h3>
      <p>If you have any questions about this Privacy Policy, please contact us at:</p>
      <ul>
        <li>Email: privacy@collegeportal.edu</li>
        <li>Phone: (123) 456-7890</li>
        <li>Address: 123 University Way, College Town, ST 12345</li>
      </ul>
      
      <h3>11. Specific Jurisdictional Rights</h3>
      <h4>11.1 For California Residents</h4>
      <p>Under the California Consumer Privacy Act (CCPA), California residents have specific rights regarding their personal information. For more details, please contact us.</p>
      
      <h4>11.2 For European Economic Area Residents</h4>
      <p>If you are located in the European Economic Area (EEA), you have rights under the General Data Protection Regulation (GDPR). The data controller for your information is the College Admission Portal.</p>
      
      <h3>12. Consent</h3>
      <p>By using our Portal, you consent to the collection, use, and disclosure of your information as described in this Privacy Policy.</p>
    `;
        policyModal.show();
    });
});