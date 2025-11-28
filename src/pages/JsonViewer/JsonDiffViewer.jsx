import React, { useState, useRef, useEffect, useCallback } from 'react';
import { DiffEditor } from '@monaco-editor/react';
import { Box, Button, Stack, Typography, Card } from '@mui/material';
import DropdownCard from '../../components/DropdownCard/DropdownCard';

export default function JsonDiffViewer({ originalJson, modifiedJson }) {
    const diffEditorRef = useRef(null);
    const [changes, setChanges] = useState([]);
    const [currentDiffIndex, setCurrentDiffIndex] = useState(0);
    const originalModelRef = useRef(null);
    const modifiedModelRef = useRef(null);

  const formatJson = (json) => {
    try {
      return JSON.stringify(json, null, 2);
    } catch {
      return '';
    }
  };

  const handleEditorMount = (editor) => {
    diffEditorRef.current = editor;

    // Listen for diff updates and re-calculate changes
    // This is crucial because diff computation can be asynchronous
    editor.onDidUpdateDiff(() => {
        console.log('Diff updated!');
        updateChanges();
      });

    const model = editor.getModel();
    if (model && model.original && model.modified) {
      originalModelRef.current = model.original;
      modifiedModelRef.current = model.modified;
    }

   // Initial calculation of changes when the editor first mounts
    updateChanges();
  };

   // Helper to extract character-level changes
   const getCharacterChanges = useCallback((charChanges) => {
    if (!charChanges || charChanges.length === 0) return [];
    return charChanges.map(charChange => ({
      originalStartColumn: charChange.originalStartColumn,
      originalEndColumn: charChange.originalEndColumn,
      modifiedStartColumn: charChange.modifiedStartColumn,
      modifiedEndColumn: charChange.modifiedEndColumn,
    }));
  }, []);
// Function to extract and process line changes from the diff editor
const updateChanges = useCallback(() => {
    if (diffEditorRef.current) {
      const lineChanges = diffEditorRef.current.getLineChanges();

      // Ensure lineChanges is not null or undefined before proceeding
      if (!lineChanges) {
        console.log('No line changes available yet or diff not computed.');
        setChanges([]);
        setCurrentDiffIndex(-1); // Reset index if no changes
        return;
      }

      const detectedChanges = [];
    lineChanges.forEach((change) => {
      let changeInfo = {};

      if (change.originalEndLineNumber === 0 && change.modifiedEndLineNumber > 0) {
        // Addition: Present only in modified content
        changeInfo = {
          type: 'Added',
          line: change.modifiedStartLineNumber, // Line in modified editor
          editorType: 'modified',
          originalLines: [],
          modifiedLines: getLines(diffEditorRef.current.getModifiedEditor(), change.modifiedStartLineNumber, change.modifiedEndLineNumber),
          charDiffs: getCharacterChanges(change.charChanges) // Char changes even for additions if partial lines are added
        };
      } else if (change.modifiedEndLineNumber === 0 && change.originalEndLineNumber > 0) {
        // Deletion: Present only in original content
        changeInfo = {
          type: 'Deleted',
          line: change.originalStartLineNumber, // Line in original editor
          editorType: 'Json1',
          originalLines: getLines(diffEditorRef.current.getOriginalEditor(), change.originalStartLineNumber, change.originalEndLineNumber),
          modifiedLines: [],
          charDiffs: getCharacterChanges(change.charChanges) // Char changes even for deletions if partial lines are deleted
        };
      } else {
        // Modification: Lines present in both, with differences
        changeInfo = {
          type: 'Modified',
          originalLine: change.originalStartLineNumber,
          modifiedLine: change.modifiedStartLineNumber, // Line in modified editor
          editorType: 'modified', // Default to modified for scrolling modified content
          originalLines: getLines(diffEditorRef.current.getOriginalEditor(), change.originalStartLineNumber, change.originalEndLineNumber),
          modifiedLines: getLines(diffEditorRef.current.getModifiedEditor(), change.modifiedStartLineNumber, change.modifiedEndLineNumber),
          charDiffs: getCharacterChanges(change.charChanges) // Character-level changes for modifications
        };
      }
      detectedChanges.push(changeInfo);
    });

    setChanges(detectedChanges);
    console.log('Detected Changes:', detectedChanges);
      // Scroll to the first diff if there are any
      if (detectedChanges.length > 0) {
        scrollToLine(detectedChanges[0].line || detectedChanges[0].modifiedLine);
      }
    }
  }, []); // No dependencies for updateChanges as it uses ref directly

  // Helper to get line content from an editor model
  const getLines = (editor, startLine, endLine) => {
    const model = editor.getModel();
    if (!model) return [];
    const lines = [];
    for (let i = startLine; i <= endLine; i++) {
      lines.push(model.getLineContent(i));
    }
    return lines;
  };
  
  // Function to scroll the modified editor to a specific line
  const scrollToLine = useCallback((lineNumber) => {
    if (diffEditorRef.current && lineNumber) {
      const modifiedEditor = diffEditorRef.current.getModifiedEditor();
      if (modifiedEditor) {
        modifiedEditor.revealLineInCenter(lineNumber);
        // Optionally, focus the editor as well
        modifiedEditor.focus();
      }
    }
  }, []);

  // Function to navigate between diffs using "Prev" and "Next" buttons
  const scrollToDiff = useCallback((direction) => {
    if (changes.length === 0) return;

    let newIndex = currentDiffIndex;
    if (direction === 'next') {
      newIndex = (currentDiffIndex + 1) % changes.length;
    } else if (direction === 'prev') {
      newIndex = (currentDiffIndex - 1 + changes.length) % changes.length;
    }

    setCurrentDiffIndex(newIndex);
    const targetDiff = changes[newIndex];
    // For deletions, there's no modified line, so we scroll the original editor
    // For additions/modifications, we scroll the modified editor
    if (targetDiff.type === 'Deleted') {
        const originalEditor = diffEditorRef.current.getOriginalEditor();
        if (originalEditor) {
            originalEditor.revealLineInCenter(targetDiff.line);
            originalEditor.focus();
        }
    } else {
        scrollToLine(targetDiff.line || targetDiff.modifiedLine);
    }
  }, [changes, currentDiffIndex, scrollToLine]);


  // Ensure initial scroll to the first diff if available
  useEffect(() => {
    if (changes.length > 0 && currentDiffIndex === 0) {
      // This ensures that after changes are loaded, it scrolls to the first one
      // The updateChanges already does this, but this is a safeguard.
      const targetDiff = changes[0];
      if (targetDiff.type === 'Deleted') {
        const originalEditor = diffEditorRef.current.getOriginalEditor();
        if (originalEditor) {
            originalEditor.revealLineInCenter(targetDiff.line);
        }
      } else {
        scrollToLine(targetDiff.line || targetDiff.modifiedLine);
      }
    }
  }, [changes, currentDiffIndex, scrollToLine]);

  // ✅ CLEANUP to fix TextModel dispose error
  useEffect(() => {
    return () => {
        diffEditorRef.current?.dispose?.(); // Dispose the editor itself
        originalModelRef.current?.dispose?.(); // Dispose original model
        modifiedModelRef.current?.dispose?.(); // Dispose modified model
    };
  }, []);

  return (
    <Box>
      <Stack direction="row" spacing={2} mb={1}>
        <Button variant="outlined" onClick={() => scrollToDiff('prev')} sx={{ color: '#E51E25', borderColor: '#E51E25', fontFamily: 'Body, sans-serif', fontStyle: 'italic', 
        '&:hover': { backgroundColor: '#ffe6e7', borderColor: '#E51E25' },}}>
            Prev
        </Button>

        <Typography variant="subtitle1" mb={1} align="left" sx={{ justifyContent: 'center', fontFamily: 'Body, sans-serif', fontStyle: 'italic', fontWeight: "bold" }}>
            {currentDiffIndex+1}/{changes.length}
        </Typography>

        <Button variant="outlined" onClick={() => scrollToDiff('next')} sx={{ color: '#E51E25', borderColor: '#E51E25', fontFamily: 'Body, sans-serif', fontStyle: 'italic', 
        '&:hover': { backgroundColor: '#ffe6e7', borderColor: '#E51E25' },}}>
            Next
        </Button>
      </Stack>

      <Card >
      <Box sx={{ height: '600px', border: '1px solid #ccc', borderRadius: 4 }}>
        <DropdownCard/>
        <DiffEditor
          height="100%"
          theme="vs-light"
          language="json"
          original={formatJson(originalJson)}
          modified={formatJson(modifiedJson)}
          onMount={handleEditorMount}
          options={{
            renderSideBySide: true,
            readOnly: false,
            minimap: { enabled: true },
            wordWrap: 'off',
            automaticLayout: true,
          }}
        />
      </Box>
      </Card>
    </Box>
  );
}
