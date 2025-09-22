import React from 'react';

const FAQ = () => {
  return (
    <section className="py-5 web3-section" id="faq">
      <div className="container px-5 my-5">
        <div className="text-center mb-5">
          <h2 className="fw-bolder">Frequently Asked Questions</h2>
          <p className="lead fw-normal text-muted mb-0">Addressing your most common questions.</p>
        </div>
        <div className="accordion" id="faqAccordion">
          {/* FAQ Item 1 */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingOne">
              <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                What is X Bot DropXpert?
              </button>
            </h2>
            <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                X Bot DropXpert is a Chrome extension designed to automate your Twitter marketing and engagement. It can scrape user lists, automatically engage with users (follow, like, reply), and find new leads by searching for keywords. The goal is to help you grow your audience and build connections efficiently.
              </div>
            </div>
          </div>
          {/* FAQ Item 2 */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingTwo">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                How does the credit system work?
              </button>
            </h2>
            <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                Our extension operates on a credit system. Each major action, such as an AI-powered reply or starting a scrape, consumes a certain number of credits. This allows us to cover the costs of the AI services and maintain the extension. You can purchase more credits through our various packages.
              </div>
            </div>
          </div>
          {/* FAQ Item 3 */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingThree">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                Is it safe to automate actions on Twitter?
              </button>
            </h2>
            <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                While automation tools can be very effective, it's important to use them responsibly. Our extension uses randomized delays to mimic human behavior and reduce risk. However, excessive or spammy use of any automation tool can violate Twitter's terms of service. We recommend using the tool moderately and with a genuine intent to engage. For more information, please see our <a href="/terms">Terms of Service</a>.
              </div>
            </div>
          </div>
          {/* FAQ Item 4 */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingFour">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                How does the AI reply generation work?
              </button>
            </h2>
            <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                Our AI-powered reply feature uses advanced language models to analyze the context of a tweet and generate a relevant and natural-sounding response. You can guide the AI with your own custom prompts to ensure the replies align with your tone and goals.
              </div>
            </div>
          </div>
          {/* FAQ Item 5 */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingFive">
              <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                What data do you collect?
              </button>
            </h2>
            <div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#faqAccordion">
              <div className="accordion-body">
                We take your privacy seriously. We use your Google account for authentication purposes only. The extension interacts with data on Twitter pages that you have open, but this data is processed locally in your browser and is not stored on our servers. For a complete breakdown, please read our <a href="/privacy">Privacy Policy</a>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
