'use server';

import fetch from 'node-fetch';
import * as cheerio from 'cheerio';

/**
 * Fetches content from a URL and extracts the main text content,
 * preserving paragraph structure.
 * @param url The URL to fetch content from.
 * @returns A string containing the cleaned and formatted text content of the page.
 */
export async function loadFromUrl(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove elements that are typically not part of the main content
    $('script, style, nav, header, footer, aside, .sidebar, .ad, .advertisement, .ad-container, .related-posts, .comments, .cookie-banner, noscript').remove();

    // Find the best candidate for the main content
    let mainContent;
    const selectors = ['article', 'main', '[role="main"]', '.post-content', '.entry-content', '#content', '#main'];
    for (const selector of selectors) {
      if ($(selector).length) {
        mainContent = $(selector);
        break;
      }
    }

    // If no specific container is found, fall back to the body
    if (!mainContent) {
        mainContent = $('body');
    }
    
    // Extract text only from paragraphs to maintain structure and exclude headers/noise
    const textBlocks: string[] = [];
    mainContent.find('p').each((i, el) => {
        const text = $(el).text().trim();
        // Filter out very short lines which are likely not real paragraphs (e.g., bylines, captions)
        if (text && text.length > 25) {
            textBlocks.push(text);
        }
    });

    if (textBlocks.length === 0) {
        // If no paragraphs were found, fall back to the raw text of the container
        return mainContent.text().replace(/\s\s+/g, ' ').trim();
    }
    
    // Join the blocks with newlines to preserve paragraph breaks
    const cleanedText = textBlocks.join('\n\n');
    
    return cleanedText;

  } catch (error) {
    console.error(`Error fetching or parsing URL: ${url}`, error);
    throw new Error('Failed to load or parse content from the provided URL.');
  }
}
