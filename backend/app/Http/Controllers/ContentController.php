<?php

namespace App\Http\Controllers;

use App\Services\AdminAuth;
use App\Services\ContentService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ContentController extends Controller
{
    public function __construct(private ContentService $content) {}

    /**
     * Return the full content object keyed by section name.
     */
    public function index(): JsonResponse
    {
        return response()->json($this->content->all());
    }

    /**
     * Verify the admin email + password and issue a signed access token.
     */
    public function login(Request $request, AdminAuth $adminAuth): JsonResponse
    {
        $identifier = (string) ($request->input('email') ?: $request->input('username'));
        $password = (string) $request->input('password');

        $admin = $adminAuth->attempt($identifier, $password);

        if (! $admin) {
            return response()->json(['error' => 'Incorrect ID or password'], 401);
        }

        return response()->json([
            'token' => $adminAuth->issueToken($admin),
            'user' => [
                'id' => $admin->id,
                'name' => $admin->name,
                'username' => $admin->username,
                'email' => $admin->email,
            ],
        ]);
    }

    /**
     * Replace an entire section (site settings, feature images or filters).
     */
    public function updateSection(Request $request, string $section): JsonResponse
    {
        if (! $this->content->isSection($section)) {
            return response()->json(['error' => 'Section not found'], 404);
        }

        if (! $this->content->isUpdateableSection($section)) {
            return response()->json(['error' => 'Section cannot be replaced'], 400);
        }

        return response()->json($this->content->updateSection($section, $request->all()));
    }

    /**
     * Append an item to a list section.
     */
    public function addItem(Request $request, string $section): JsonResponse
    {
        if (! $this->content->isItemSection($section)) {
            return response()->json(['error' => 'Not an array section'], 400);
        }

        return response()->json($this->content->addItem($section, $request->all()), 201);
    }

    /**
     * Update a single item inside a list section.
     */
    public function updateItem(Request $request, string $section, string $id): JsonResponse
    {
        if (! $this->content->isItemSection($section)) {
            return response()->json(['error' => 'Not an array section'], 400);
        }

        $item = $this->content->updateItem($section, $id, $request->all());

        if ($item === null) {
            return response()->json(['error' => 'Item not found'], 404);
        }

        return response()->json($item);
    }

    /**
     * Remove a single item from a list section.
     */
    public function deleteItem(Request $request, string $section, string $id): JsonResponse
    {
        if (! $this->content->isItemSection($section)) {
            return response()->json(['error' => 'Not an array section'], 400);
        }

        $item = $this->content->deleteItem($section, $id);

        if ($item === null) {
            return response()->json(['error' => 'Item not found'], 404);
        }

        return response()->json($item);
    }
}
