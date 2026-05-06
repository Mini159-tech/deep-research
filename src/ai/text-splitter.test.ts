import assert from 'node:assert';
import { describe, it, beforeEach } from 'node:test';
import { RecursiveCharacterTextSplitter } from './text-splitter';

describe('RecursiveCharacterTextSplitter', () => {
  let splitter: RecursiveCharacterTextSplitter;

  beforeEach(() => {
    splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 50,
      chunkOverlap: 10,
    });
  });

  it('1. Sentence splitting: should split sentences by period and preserve punctuation', () => {
    splitter.chunkSize = 25;
    splitter.chunkOverlap = 0;
    const text = 'First sentence. Second sentence. Third one.';
    
    // We expect the periods to be preserved
    assert.deepEqual(
      splitter.splitText(text),
      ['First sentence.', 'Second sentence.', 'Third one.']
    );
  });

  it('2. Large text: should split large continuous text into equal chunks', () => {
    const largeText = 'A'.repeat(1000);
    splitter.chunkSize = 200;
    splitter.chunkOverlap = 0;
    
    assert.deepEqual(
      splitter.splitText(largeText),
      Array(5).fill('A'.repeat(200))
    );
  });

  it('3. Special characters: should ensure correct splitting behavior without creating oversized chunks', () => {
    const specialCharText = 'Hello!@# world$%^ &*( this) is+ a-test';
    
    splitter.chunkSize = 10;
    splitter.chunkOverlap = 0;
    
    assert.deepEqual(
      splitter.splitText(specialCharText),
      ['Hello!@#', 'world$%^', '&*( this)', 'is+ a-test']
    );
  });

  it('4. Edge case: chunkOverlap >= chunkSize -> must throw error', () => {
    splitter.chunkSize = 50;
    splitter.chunkOverlap = 50;

    assert.throws(
      () => splitter.splitText('Invalid configuration'),
      new Error('Cannot have chunkOverlap >= chunkSize')
    );
  });

  it('5. Newline priority: \\n should be prioritized over other separators', () => {
    splitter.chunkSize = 70;
    const text = 'Hello world, this is a test. If I have a period, it splits.\nOr, if there is a new line, it splits.';
    
    assert.deepEqual(
      splitter.splitText(text),
      [
        'Hello world, this is a test. If I have a period, it splits.',
        'Or, if there is a new line, it splits.'
      ]
    );
  });
});
