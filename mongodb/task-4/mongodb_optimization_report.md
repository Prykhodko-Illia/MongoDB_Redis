## Step 1. Analyze Query Performance

### Raw output

```js
{
  explainVersion: '1',
  queryPlanner: {
    namespace: 'bookstore.books',
    parsedQuery: {
      '$and': [
        { category: { '$eq': 'Programming' } },
        { published_year: { '$gte': 2020 } }
      ]
    },
    indexFilterSet: false,
    queryHash: '92EDD004',
    planCacheShapeHash: '92EDD004',
    planCacheKey: '195A970C',
    optimizationTimeMillis: 0,
    maxIndexedOrSolutionsReached: false,
    maxIndexedAndSolutionsReached: false,
    maxScansToExplodeReached: false,
    prunedSimilarIndexes: false,
    winningPlan: {
      isCached: false,
      stage: 'COLLSCAN',
      filter: {
        '$and': [
          { category: { '$eq': 'Programming' } },
          { published_year: { '$gte': 2020 } }
        ]
      },
      direction: 'forward'
    },
    rejectedPlans: []
  },
  executionStats: {
    executionSuccess: true,
    nReturned: 0,
    executionTimeMillis: 0,
    totalKeysExamined: 0,
    totalDocsExamined: 33,
    executionStages: {
      isCached: false,
      stage: 'COLLSCAN',
      filter: {
        '$and': [
          { category: { '$eq': 'Programming' } },
          { published_year: { '$gte': 2020 } }
        ]
      },
      nReturned: 0,
      executionTimeMillisEstimate: 0,
      works: 34,
      advanced: 0,
      needTime: 33,
      needYield: 0,
      saveState: 0,
      restoreState: 0,
      isEOF: 1,
      direction: 'forward',
      docsExamined: 33
    }
  },
  queryShapeHash: '645208F9B71E861ACE7FF0DDB2AC0305644AC41E7B68CF04AB331BF413CBCEA4',
  command: {
    find: 'books',
    filter: { category: 'Programming', published_year: { '$gte': 2020 } },
    '$db': 'bookstore'
  },
  serverInfo: {
    host: 'MacBook-Pro-Illa.local',
    port: 27017,
    version: '8.0.26',
    gitVersion: 'a2c24805265db119cc39f2f54e067b4294a4ddd2'
  },
  serverParameters: {
    internalQueryFacetBufferSizeBytes: 104857600,
    internalQueryFacetMaxOutputDocSizeBytes: 104857600,
    internalLookupStageIntermediateDocumentMaxSizeBytes: 104857600,
    internalDocumentSourceGroupMaxMemoryBytes: 104857600,
    internalQueryMaxBlockingSortMemoryUsageBytes: 104857600,
    internalQueryProhibitBlockingMergeOnMongoS: 0,
    internalQueryMaxAddToSetBytes: 104857600,
    internalDocumentSourceSetWindowFieldsMaxMemoryBytes: 104857600,
    internalQueryFrameworkControl: 'trySbeRestricted',
    internalQueryPlannerIgnoreIndexWithCollationForRegex: 1
  },
  ok: 1
}

```

1. How many documents were scanned?
33

2. Was a collection scan performed?
Yes

3. What was the execution time?
~ 0 ms

## Step 2. Create an Index

![](../images/task-4/index-creation.png)

## Step 3. Re-run Performance Analysis

#### RAW OUTPUT
```js
{
  explainVersion: '1',
  queryPlanner: {
    namespace: 'bookstore.books',
    parsedQuery: {
      '$and': [
        { category: { '$eq': 'Programming' } },
        { published_year: { '$gte': 2020 } }
      ]
    },
    indexFilterSet: false,
    queryHash: '92EDD004',
    planCacheShapeHash: '92EDD004',
    planCacheKey: '795A952C',
    optimizationTimeMillis: 0,
    maxIndexedOrSolutionsReached: false,
    maxIndexedAndSolutionsReached: false,
    maxScansToExplodeReached: false,
    prunedSimilarIndexes: false,
    winningPlan: {
      isCached: false,
      stage: 'FETCH',
      inputStage: {
        stage: 'IXSCAN',
        keyPattern: { category: 1, published_year: 1 },
        indexName: 'category_1_published_year_1',
        isMultiKey: false,
        multiKeyPaths: { category: [], published_year: [] },
        isUnique: false,
        isSparse: false,
        isPartial: false,
        indexVersion: 2,
        direction: 'forward',
        indexBounds: {
          category: [ '["Programming", "Programming"]' ],
          published_year: [ '[2020, inf.0]' ]
        }
      }
    },
    rejectedPlans: []
  },
  executionStats: {
    executionSuccess: true,
    nReturned: 0,
    executionTimeMillis: 1,
    totalKeysExamined: 0,
    totalDocsExamined: 0,
    executionStages: {
      isCached: false,
      stage: 'FETCH',
      nReturned: 0,
      executionTimeMillisEstimate: 0,
      works: 1,
      advanced: 0,
      needTime: 0,
      needYield: 0,
      saveState: 0,
      restoreState: 0,
      isEOF: 1,
      docsExamined: 0,
      alreadyHasObj: 0,
      inputStage: {
        stage: 'IXSCAN',
        nReturned: 0,
        executionTimeMillisEstimate: 0,
        works: 1,
        advanced: 0,
        needTime: 0,
        needYield: 0,
        saveState: 0,
        restoreState: 0,
        isEOF: 1,
        keyPattern: { category: 1, published_year: 1 },
        indexName: 'category_1_published_year_1',
        isMultiKey: false,
        multiKeyPaths: { category: [], published_year: [] },
        isUnique: false,
        isSparse: false,
        isPartial: false,
        indexVersion: 2,
        direction: 'forward',
        indexBounds: {
          category: [ '["Programming", "Programming"]' ],
          published_year: [ '[2020, inf.0]' ]
        },
        keysExamined: 0,
        seeks: 1,
        dupsTested: 0,
        dupsDropped: 0
      }
    }
  },
  queryShapeHash: '645208F9B71E861ACE7FF0DDB2AC0305644AC41E7B68CF04AB331BF413CBCEA4',
  command: {
    find: 'books',
    filter: { category: 'Programming', published_year: { '$gte': 2020 } },
    '$db': 'bookstore'
  },
  serverInfo: {
    host: 'MacBook-Pro-Illa.local',
    port: 27017,
    version: '8.0.26',
    gitVersion: 'a2c24805265db119cc39f2f54e067b4294a4ddd2'
  },
  serverParameters: {
    internalQueryFacetBufferSizeBytes: 104857600,
    internalQueryFacetMaxOutputDocSizeBytes: 104857600,
    internalLookupStageIntermediateDocumentMaxSizeBytes: 104857600,
    internalDocumentSourceGroupMaxMemoryBytes: 104857600,
    internalQueryMaxBlockingSortMemoryUsageBytes: 104857600,
    internalQueryProhibitBlockingMergeOnMongoS: 0,
    internalQueryMaxAddToSetBytes: 104857600,
    internalDocumentSourceSetWindowFieldsMaxMemoryBytes: 104857600,
    internalQueryFrameworkControl: 'trySbeRestricted',
    internalQueryPlannerIgnoreIndexWithCollationForRegex: 1
  },
  ok: 1
}

```

1. How many documents were scanned?
0

2. Was a collection scan performed?
NO, IXSCAN

3. What was the execution time?
~ 1 ms

### Step 4. Performance Report

* Why indexes improve performance.
using special structure they change full table scan to the index scan from O(N) to O(log N)

* Differences between COLLSCAN and IXSCAN.
Scans N elements vs scan (log N) elements

* How many documents were examined before and after indexing.
33 vs 0

* Whether execution time improved.
NO - small dataset

