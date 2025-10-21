'use server';

import fetch from 'node-fetch';
import * as cheerio from 'cheerio';

/**
 * Fetches content from a URL and extracts the main text content.
 * @param url The URL to fetch content from.
 * @returns A string containing the cleaned text content of the page.
 */
export async function loadFromUrl(url: string): Promise<string> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const html = await response.text();
    const $ = cheerio.load(html);

    // Remove script and style elements
    $('script, style').remove();

    // Attempt to find the main article body, common in news sites and blogs
    let mainContent = $('article').text() || $('main').text() || $('.post-content').text() || $('.entry-content').text();

    if (!mainContent) {
        // Fallback to the whole body if specific containers are not found
        mainContent = $('body').text();
    }
    
    // Clean up the text: remove excess whitespace and newlines
    const cleanedText = mainContent.replace(/\s+/g, ' ').trim();
    
    return cleanedText;

  } catch (error) {
    console.error(`Error fetching or parsing URL: ${url}`, error);
    throw new Error('Failed to load or parse content from the provided URL.');
  }
}
