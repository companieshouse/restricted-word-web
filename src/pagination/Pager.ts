import PaginationOptions from "./PaginationOptions";

class Pager<T> {
    private static readonly _defaultResultsPerPage = 30;

    private readonly _resultsPerPage: number;

    private readonly _totalPages: number;

    private readonly _currentPage: number;

    private readonly _results: T[];

    public constructor(requestedPage: string | undefined, results: T[], resultsPerPage?: number) {
        this._resultsPerPage = resultsPerPage || Pager._defaultResultsPerPage;

        this._totalPages = Math.ceil(results.length / this._resultsPerPage);
        this._currentPage = Number.parseInt(requestedPage ?? "") || 1;

        if (this._currentPage < 1) {
            this._currentPage = 1;
        } else if (this._currentPage > this._totalPages) {
            this._currentPage = this._totalPages;
        }

        this._results = results;
    }

    public getPaginationOptions(): PaginationOptions {
        const startOfRangeOffset = this._currentPage * this._resultsPerPage - this._resultsPerPage;

        const endOfRange = startOfRangeOffset + this._resultsPerPage;
        const endOfPage = Math.min(endOfRange, this._results.length);

        return {
            previousPage: this._currentPage - 1,
            nextPage: this._currentPage + 1,
            currentPage: this._currentPage,
            totalPages: this._totalPages,
            numResults: this._results.length,
            startOfPage: startOfRangeOffset + 1,
            endOfPage: endOfPage,
        };
    }

    public pageResults(): T[] {
        const pagedResults = this._results.slice(
            (this._currentPage - 1) * this._resultsPerPage,
            this._currentPage * this._resultsPerPage
        );

        return pagedResults;
    }
}

export default Pager;
